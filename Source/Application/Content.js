import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ContentDirectory = join(process.cwd(), "Source", "Resources", "Content");

/** Asset folders served from the site root, so every page can reference them with an absolute path. */
const AssetPrefix = /^(img|tiles|fonts)\//;

function readJson(path) {
	return JSON.parse(readFileSync(path, "utf8"));
}

function absoluteAssets(value) {
	if (typeof value === "string") return AssetPrefix.test(value) ? "/" + value : value;
	if (Array.isArray(value)) return value.map(absoluteAssets);
	if (value && typeof value === "object") {
		return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, absoluteAssets(item)]));
	}
	return value;
}

/** Projects in display order: one file per project, ordered by its numeric file prefix. */
export function loadProjects() {
	const directory = join(ContentDirectory, "Projects");
	return readdirSync(directory)
		.filter((name) => name.endsWith(".json"))
		.sort()
		.map((name) => absoluteAssets(readJson(join(directory, name))));
}

/** English dictionary keyed by the exact Italian source string. */
export function loadTranslations() {
	return readJson(join(ContentDirectory, "Translations.json"));
}

/** Gallery images that also exist as a small variant for narrow screens. */
export function loadSmallTiles() {
	return absoluteAssets(readJson(join(ContentDirectory, "SmallTiles.json")));
}

/** Work experience and fields of expertise shown on the home and about pages. */
export function loadCareer() {
	return readJson(join(ContentDirectory, "Career.json"));
}
