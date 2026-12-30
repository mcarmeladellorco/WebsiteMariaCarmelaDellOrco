import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { AnalyticsId } from "../Source/Application/Site.js";
import { loadCareer, loadProjects, loadSmallTiles, loadTranslations } from "../Source/Application/Content.js";

const VirtualId = "virtual:mcdo-application";
const ResolvedId = "\0" + VirtualId;
const ScriptsDirectory = join(process.cwd(), "Source", "Interface", "Scripts");

/**
 * Builds the client application from its numbered parts: the content globals first,
 * then every file in Source/Interface/Scripts, in name order, inside one shared scope.
 */
export function applicationPlugin() {
	return {
		name: "mcdo-application",
		resolveId(id) {
			return id === VirtualId ? ResolvedId : null;
		},
		load(id) {
			if (id !== ResolvedId) return null;
			const parts = readdirSync(ScriptsDirectory).filter((name) => name.endsWith(".js")).sort();
			for (const name of parts) this.addWatchFile(join(ScriptsDirectory, name));
			const globals =
				`window.PROJECTS=${JSON.stringify(loadProjects())};\n` +
				`window.I18N=${JSON.stringify(loadTranslations())};\n` +
				`window.SMALL=${JSON.stringify(loadSmallTiles())};\n` +
				`window.CAREER=${JSON.stringify(loadCareer())};\n` +
				`window.ANALYTICS_ID=${JSON.stringify(AnalyticsId)};\n`;
			const body = parts.map((name) => readFileSync(join(ScriptsDirectory, name), "utf8")).join("");
			return globals + "(function(){\n" + body + "\n})();\n";
		},
	};
}
