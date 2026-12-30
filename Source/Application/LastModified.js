import { execFileSync } from "node:child_process";

/** Date (YYYY-MM-DD) of the last commit that changed one of the given paths; today when git has no answer. */
export function lastModified(paths) {
	try {
		const date = execFileSync("git", ["log", "-1", "--format=%cs", "--", ...paths], { encoding: "utf8" }).trim();
		if (date) return date;
	} catch {
		// Not a git checkout: fall back to the build date.
	}
	return new Date().toISOString().slice(0, 10);
}
