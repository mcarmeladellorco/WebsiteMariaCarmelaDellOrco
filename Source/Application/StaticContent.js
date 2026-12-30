import { parse, NodeType } from "node-html-parser";
import { keyOf } from "./Seo.js";
import { Categories, Name, pathOf } from "./Site.js";

const HeadingTags = new Set(["h1", "h2", "h3", "h4"]);
const TextTags = new Set(["p", "li", "dt", "dd", "figcaption"]);
const InlineTags = new Set(["span", "a", "b", "i", "em", "strong", "small", "br", "sup", "sub", "wbr", "abbr", "time"]);
const SkippedTags = new Set(["svg", "script", "style", "button", "template", "noscript"]);

function escape(text) {
	return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function clean(text) {
	return text.replace(/\s+/g, " ").trim();
}

function isHidden(node) {
	return node.getAttribute("aria-hidden") === "true";
}

/** Text of an element, as HTML, without the parts that are only decoration (hidden from assistive technology). Keeps external and mail links. */
function textOf(node, separator) {
	const pieces = [];
	for (const child of node.childNodes) {
		if (child.nodeType === NodeType.TEXT_NODE) {
			pieces.push(escape(child.rawText));
		} else if (child.nodeType === NodeType.ELEMENT_NODE) {
			if (SkippedTags.has(child.rawTagName) || isHidden(child)) continue;
			const inner = textOf(child, separator);
			const href = child.rawTagName === "a" ? child.getAttribute("href") : null;
			pieces.push(href && /^(https?:|mailto:)/.test(href) && inner ? `<a href="${escape(href)}">${inner}</a>` : inner);
		}
	}
	return clean(pieces.join(separator));
}

function isLeaf(node) {
	return node.childNodes.every(
		(child) => child.nodeType !== NodeType.ELEMENT_NODE || SkippedTags.has(child.rawTagName) || isHidden(child) || InlineTags.has(child.rawTagName),
	);
}

/** Turns the markup of a page section into plain headings and paragraphs, in reading order. */
export function outline(html) {
	const root = parse(html);
	const out = [];
	const walk = (node) => {
		for (const child of node.childNodes) {
			if (child.nodeType !== NodeType.ELEMENT_NODE) continue;
			const tag = child.rawTagName;
			if (SkippedTags.has(tag) || isHidden(child)) continue;
			if (HeadingTags.has(tag)) {
				const label = child.getAttribute("aria-label");
				const text = label ? escape(clean(label)) : textOf(child, " ");
				if (text) out.push(`<${tag}>${text}</${tag}>`);
			} else if (TextTags.has(tag)) {
				const text = textOf(child, " ");
				if (text) out.push(`<p>${text}</p>`);
			} else if (isLeaf(child)) {
				const text = textOf(child, " · ");
				if (text && !/^[→←↑✕·\s]*$/.test(text.replace(/<[^>]+>/g, ""))) out.push(`<p>${text}</p>`);
			} else {
				walk(child);
			}
		}
	};
	walk(root);
	return out.join("");
}

function projectList(projects, language) {
	const items = projects
		.map(
			(project) =>
				`<li><a href="${pathOf("progetto-" + project.id, language)}">${escape(project.name)}</a> — ${escape(project.kind)}. ${escape(project.lead)}</li>`,
		)
		.join("");
	return `<ul>${items}</ul>`;
}

function careerSection(career, language) {
	const T = (italian, english) => (language === "en" ? english : italian);
	const areas = career.areas
		.map((area) => `<h3>${escape(area.t)}</h3><p>${escape(area.d)} ${escape(area.k.join(", "))}.</p>`)
		.join("");
	const jobs = career.jobs
		.map((job) => `<h3>${escape(job.r)} — ${escape(job.c)} (${escape(job.w)})</h3><p>${escape(job.d)}</p>`)
		.join("");
	return `<h2>${T("Cosa faccio", "What I do")}</h2>${areas}<h2>${T("Esperienza", "Experience")}</h2>${jobs}`;
}

/**
 * The text of the current page as plain HTML, written into the page source so that readers and
 * crawlers that do not run scripts get the same content, with real links, as visitors.
 * In the browser the interactive page replaces it, and it is hidden.
 */
export function staticContentHtml(language, view, { category, project, projects, sections, career, dictionary }) {
	const T = (italian, english) => (language === "en" ? english : italian);
	const nav =
		`<nav aria-label="${T("Pagine", "Pages")}"><ul>` +
		`<li><a href="${pathOf("home", language)}">Home</a></li>` +
		`<li><a href="${pathOf("lavori", language)}">${T("Lavori", "Work")}</a></li>` +
		`<li><a href="${pathOf("chi-sono", language)}">${T("Chi sono", "About")}</a></li>` +
		`<li><a href="${pathOf("contatti", language)}">${T("Contatti", "Contact")}</a></li>` +
		`<li><a href="${pathOf(keyOf(view, { category, id: project && project.id }), language === "it" ? "en" : "it")}" hreflang="${language === "it" ? "en" : "it"}">${T("English", "Italiano")}</a></li>` +
		`</ul></nav>`;
	let body;
	if (view === "project") {
		const steps = (project.steps || []).map((step) => `<h3>${escape(step.t)}</h3><p>${escape(step.d)}</p>`).join("");
		const images = project.shots.map((shot) => `<li>${escape(shot.alt)}</li>`).join("");
		const next = projects[(projects.indexOf(project) + 1) % projects.length];
		body =
			`<article><h1>${escape(project.name)} — ${escape(project.kind)}</h1>` +
			`<p>${escape(project.sector)}. ${escape(project.scope.join(", "))}. ${project.year ? escape(project.year) : ""}</p>` +
			`<p>${escape(project.lead)}</p>${project.intro.map((text) => `<p>${escape(text)}</p>`).join("")}` +
			steps +
			`<p>${escape(project.closing)}</p><ul>${images}</ul>` +
			`<p><a href="${pathOf("progetto-" + next.id, language)}">${T("Prossimo progetto", "Next project")}: ${escape(next.name)}</a></p></article>`;
	} else if (view === "list") {
		const found = Categories.find((item) => item.id === category);
		const shown = category ? projects.filter((item) => item.cats.includes(category)) : projects;
		const nameOf = (item) => (language === "en" && dictionary[item.short] ? dictionary[item.short] : item.short);
		const title = found ? nameOf(found) : T("Lavori", "Work");
		const others = Categories.filter((item) => item.id !== category)
			.map((item) => `<a href="${pathOf("lavori-" + item.id, language)}">${escape(nameOf(item))}</a>`)
			.join(" · ");
		body = `<h1>${escape(title)}</h1>${projectList(shown, language)}<p>${others}</p>`;
	} else if (view === "about") {
		body = outline(sections.about) + careerSection(career, language);
	} else if (view === "contact") {
		body =
			outline(sections.contact);
	} else {
		body = outline(sections.home) + careerSection(career, language) + `<h2>${T("Lavori selezionati", "Selected work")}</h2>${projectList(projects, language)}`;
	}
	return `<p>${escape(Name)} — Graphic &amp; Web Designer, Bari</p>${nav}<div>${body}</div>`;
}
