import { Categories, Name, pathOf } from "./Site.js";

function escape(text) {
	return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function projectLinks(projects, language) {
	const items = projects
		.map((project) => `<li><a href="${pathOf("progetto-" + project.id, language)}">${escape(project.name)}</a> — ${escape(project.kind)}</li>`)
		.join("");
	return `<ul>${items}</ul>`;
}

/**
 * Plain text of a page for readers and crawlers that do not run scripts.
 * It sits in a noscript element: the interactive page replaces it.
 */
export function fallbackHtml(language, view, { category, project, projects }) {
	const T = (italian, english) => (language === "en" ? english : italian);
	const home = `<p><a href="${pathOf("home", language)}">${escape(Name)}</a> — ${T("Graphic &amp; Web Designer, Bari", "Graphic &amp; Web Designer, Bari")}</p>`;
	const menu =
		`<nav aria-label="${T("Pagine", "Pages")}"><ul>` +
		`<li><a href="${pathOf("lavori", language)}">${T("Lavori", "Work")}</a></li>` +
		`<li><a href="${pathOf("chi-sono", language)}">${T("Chi sono", "About")}</a></li>` +
		`<li><a href="${pathOf("contatti", language)}">${T("Contatti", "Contact")}</a></li>` +
		`</ul></nav>`;
	let body;
	if (view === "project") {
		const steps = (project.steps || []).map((step) => `<h3>${escape(step.t)}</h3><p>${escape(step.d)}</p>`).join("");
		const images = project.shots.map((shot) => `<li>${escape(shot.alt)}</li>`).join("");
		body =
			`<article><h1>${escape(project.name)} — ${escape(project.kind)}</h1>` +
			`<p>${escape(project.sector)}. ${escape(project.scope.join(", "))}.</p>` +
			`<p>${escape(project.lead)}</p>${project.intro.map((text) => `<p>${escape(text)}</p>`).join("")}` +
			steps +
			`<p>${escape(project.closing)}</p><ul>${images}</ul></article>`;
	} else if (view === "list") {
		const cat = Categories.find((item) => item.id === category);
		const shown = category ? projects.filter((item) => item.cats.includes(category)) : projects;
		body = `<h1>${escape(cat ? cat.short : T("Lavori", "Work"))}</h1>${projectLinks(shown, language)}`;
	} else if (view === "about") {
		body = `<h1>${T("Chi sono", "About me")}</h1><p>${T(
			"Graphic e digital designer a Bari, con oltre sei anni di esperienza tra agenzia e libera professione.",
			"Graphic and digital designer in Bari with over six years of experience across agency work and freelancing.",
		)}</p>`;
	} else if (view === "contact") {
		body = `<h1>${T("Contatti", "Contact")}</h1><p><a href="mailto:mcarmeladesign@gmail.com">mcarmeladesign@gmail.com</a></p>`;
	} else {
		body = `<h1>${escape(Name)}</h1><p>${T(
			"Graphic e web designer a Bari: brand identity, packaging, UX/UI, web design e social.",
			"Graphic and web designer in Bari: brand identity, packaging, UX/UI, web design and social.",
		)}</p>${projectLinks(projects, language)}`;
	}
	return home + menu + body + `<p>${T("Per vedere il portfolio abilita JavaScript.", "Please enable JavaScript to view the portfolio.")}</p>`;
}
