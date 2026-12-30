import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { loadProjects } from "../Source/Application/Content.js";
import { allPages, pathOf } from "../Source/Application/Site.js";

// Checks that every page exists in the build and carries the tags search engines rely on.
const output = join(process.cwd(), "Output", "Static");
const failures = [];

function fileOf(path) {
	return join(output, path, "index.html");
}

for (const language of ["it", "en"]) {
	for (const key of allPages(loadProjects())) {
		const path = pathOf(key, language);
		const file = fileOf(path);
		if (!existsSync(file)) {
			failures.push(`${path}: page missing`);
			continue;
		}
		const html = readFileSync(file, "utf8");
		const required = [
			[/<title[^>]*>[^<]+<\/title>/, "title"],
			[/<meta[^>]*name="description"[^>]*content="[^"]{20,}"/, "description"],
			[new RegExp(`<link[^>]*rel="canonical"[^>]*href="https://mariacarmeladellorco.it${path}"`), "canonical"],
			[/hreflang="it"/, "hreflang it"],
			[/hreflang="en"/, "hreflang en"],
			[/hreflang="x-default"/, "hreflang x-default"],
			[/property="og:image"/, "og:image"],
			[/id="ldDyn"[^>]*type="application\/ld\+json"/, "structured data"],
			[/id="static-content"[^>]*>.*?<h1>/s, "text without JavaScript"],
		];
		for (const [pattern, label] of required) if (!pattern.test(html)) failures.push(`${path}: ${label} missing`);
		if (/(src|href)="(img|tiles|fonts)\//.test(html)) failures.push(`${path}: relative asset path`);
		if (/googletagmanager|google-analytics/i.test(html)) failures.push(`${path}: loads Google before consent`);
	}
}

for (const file of ["404.html", "sitemap.xml", "llms.txt", "robots.txt", "CNAME", ".nojekyll", "favicon.svg", "favicon.ico", "favicon-32.png"]) {
	if (!existsSync(join(output, file))) failures.push(`${file}: missing from the build`);
}

if (failures.length) {
	console.error(failures.join("\n"));
	process.exit(1);
}
console.log("Build verified: every page, tag and root file is in place.");
