import { readdirSync } from "node:fs";
import { loadProjects } from "../Application/Content.js";
import { lastModified } from "../Application/LastModified.js";
import { Site, allPages, pathOf } from "../Application/Site.js";

const Sources = ["Source/Interface", "Source/Application", "Source/Resources/Content/Career.json", "Source/Resources/Content/Translations.json"];

export function GET() {
	const projectFiles = readdirSync("Source/Resources/Content/Projects");
	const siteDate = lastModified(Sources);
	const dateOf = (key) => {
		if (!key.startsWith("progetto-")) return siteDate;
		const file = projectFiles.find((name) => name.endsWith(`-${key.slice("progetto-".length)}.json`));
		const projectDate = lastModified(["Source/Resources/Content/Projects/" + file]);
		return projectDate > siteDate ? projectDate : siteDate;
	};
	const entries = allPages(loadProjects()).map((key) => {
		const italian = Site + pathOf(key, "it");
		const english = Site + pathOf(key, "en");
		const alternates =
			`<xhtml:link rel="alternate" hreflang="it" href="${italian}"/>` +
			`<xhtml:link rel="alternate" hreflang="en" href="${english}"/>` +
			`<xhtml:link rel="alternate" hreflang="x-default" href="${italian}"/>`;
		const date = dateOf(key);
		return [italian, english].map((location) => `<url><loc>${location}</loc><lastmod>${date}</lastmod>${alternates}</url>`).join("\n");
	});
	const body =
		`<?xml version="1.0" encoding="UTF-8"?>\n` +
		`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
		entries.join("\n") +
		`\n</urlset>\n`;
	return new Response(body, { headers: { "Content-Type": "application/xml" } });
}
