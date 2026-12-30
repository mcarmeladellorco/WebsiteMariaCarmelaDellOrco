import { loadProjects } from "../Application/Content.js";
import { Site, allPages, pathOf } from "../Application/Site.js";

export function GET() {
	const entries = allPages(loadProjects()).map((key) => {
		const italian = Site + pathOf(key, "it");
		const english = Site + pathOf(key, "en");
		const alternates =
			`<xhtml:link rel="alternate" hreflang="it" href="${italian}"/>` +
			`<xhtml:link rel="alternate" hreflang="en" href="${english}"/>` +
			`<xhtml:link rel="alternate" hreflang="x-default" href="${italian}"/>`;
		return [italian, english].map((location) => `<url><loc>${location}</loc>${alternates}</url>`).join("\n");
	});
	const body =
		`<?xml version="1.0" encoding="UTF-8"?>\n` +
		`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
		entries.join("\n") +
		`\n</urlset>\n`;
	return new Response(body, { headers: { "Content-Type": "application/xml" } });
}
