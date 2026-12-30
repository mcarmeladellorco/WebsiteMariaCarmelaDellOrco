import { parse, NodeType } from "node-html-parser";

function lookup(dictionary, text) {
	return Object.prototype.hasOwnProperty.call(dictionary, text) ? dictionary[text] : text;
}

/** English copy of a project, translating the same fields as the client. */
export function translateProject(source, dictionary) {
	const t = (text) => lookup(dictionary, text);
	const project = structuredClone(source);
	project.kind = t(project.kind);
	if (project.role) project.role = t(project.role);
	project.sector = t(project.sector);
	project.scope = project.scope.map(t);
	project.lead = t(project.lead);
	project.intro = project.intro.map(t);
	project.closing = t(project.closing);
	if (project.cover) project.cover.alt = t(project.cover.alt);
	for (const shot of project.shots) {
		shot.alt = t(shot.alt);
		if (shot.hv) shot.hv.alt = t(shot.hv.alt);
	}
	for (const step of project.steps || []) {
		step.t = t(step.t);
		step.d = t(step.d);
	}
	return project;
}

/** Translates the static page markup the way the client does: exact matches of whole text nodes and labels. */
export function translateHtml(html, dictionary) {
	const root = parse(html, { comment: true, blockTextElements: { script: true, style: true, pre: true } });
	const walk = (node) => {
		if (node.nodeType === NodeType.TEXT_NODE) {
			const parent = node.parentNode && node.parentNode.rawTagName;
			if (parent === "script" || parent === "style") return;
			const raw = node.rawText;
			const text = raw.replace(/\s+/g, " ").trim();
			if (text && Object.prototype.hasOwnProperty.call(dictionary, text)) {
				node.rawText = raw.replace(raw.trim(), dictionary[text]);
			}
			return;
		}
		if (node.nodeType === NodeType.ELEMENT_NODE) {
			for (const attribute of ["aria-label", "alt"]) {
				const value = node.getAttribute && node.getAttribute(attribute);
				if (value && Object.prototype.hasOwnProperty.call(dictionary, value)) {
					node.setAttribute(attribute, dictionary[value]);
				}
			}
			if (node.rawTagName === "a") {
				const href = node.getAttribute("href");
				if (href && href.startsWith("mailto:")) node.setAttribute("href", href.replace("Nuovo%20progetto", "New%20project"));
			}
		}
		for (const child of node.childNodes) walk(child);
	};
	walk(root);
	return root.toString();
}

/** English copy of any structure of text, translating every string that has an entry in the dictionary. */
export function translateDeep(value, dictionary) {
	if (typeof value === "string") return Object.prototype.hasOwnProperty.call(dictionary, value) ? dictionary[value] : value;
	if (Array.isArray(value)) return value.map((item) => translateDeep(item, dictionary));
	if (value && typeof value === "object") {
		return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, translateDeep(item, dictionary)]));
	}
	return value;
}
