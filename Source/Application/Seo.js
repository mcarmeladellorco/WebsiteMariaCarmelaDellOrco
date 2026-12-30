import { Categories, Name, Site, pathOf } from "./Site.js";

function cut(text, length) {
	text = String(text).replace(/\s+/g, " ").trim();
	return text.length > length ? text.slice(0, length - 1).replace(/\s+\S*$/, "") + "…" : text;
}

/** Page key used by the client router for a page description. */
export const PersonId = Site + "/#person";
export const WebsiteId = Site + "/#website";

export function keyOf(view, { category, id } = {}) {
	if (view === "project") return "progetto-" + id;
	if (view === "list") return category ? "lavori-" + category : "lavori";
	if (view === "about") return "chi-sono";
	if (view === "contact") return "contatti";
	return "home";
}

/**
 * Title, description, image, canonical address, language alternates and structured data
 * of one page. The client builds the same values when it navigates, so both must stay equal.
 */
export function pageMeta(language, view, { category, id, project, projects, dictionary = {} } = {}) {
	const T = (italian, english) => (language === "en" ? english : italian);
	const key = keyOf(view, { category, id });
	const found = category ? Categories.find((item) => item.id === category) : null;
	const cat = found ? { ...found, short: language === "en" && dictionary[found.short] ? dictionary[found.short] : found.short } : null;
	let title, description;
	let image = { src: "/img/og.png", w: 1200, h: 630, alt: "" };

	if (view === "about") {
		title = T(`Chi sono — ${Name}, graphic designer a Bari`, `About me — ${Name}, graphic designer in Bari`);
		description = T(
			"Chi sono: graphic e digital designer a Bari, con oltre sei anni di esperienza tra agenzia e libera professione. Esperienze, formazione e strumenti.",
			"About me: graphic and digital designer in Bari with over six years of experience across agency work and freelancing. Experience, education and tools.",
		);
	} else if (view === "contact") {
		title = T(`Contatti — ${Name}`, `Contact — ${Name}`);
		description = T(
			`Contatta ${Name}, graphic e web designer a Bari: email, social e recapiti.`,
			`Contact ${Name}, graphic and web designer in Bari: email, social media and contact details.`,
		);
	} else if (view === "list" && cat) {
		title = cat.short + T(" — Lavori — ", " — Work — ") + Name;
		description = T(
			`Progetti di ${cat.short} di ${Name}, graphic e web designer a Bari.`,
			`Selected ${cat.short} projects by ${Name}, graphic and web designer in Bari.`,
		);
	} else if (view === "list") {
		title = T(`Lavori e progetti — ${Name}`, `Work and projects — ${Name}`);
		description = T(
			`Tutti i progetti di ${Name}: brand identity, packaging, UX/UI e social.`,
			`All projects by ${Name}: brand identity, packaging, UX/UI and social media.`,
		);
	} else if (view === "project") {
		title = `${project.name}: ${project.kind} — ${Name}`;
		description = cut(`${project.name} — ${project.kind}. ${project.lead}`, 158);
		image = { src: project.cover.src, w: project.cover.w, h: project.cover.h, alt: project.cover.alt };
	} else {
		title = T(`${Name} — Graphic & Web Designer a Bari`, `${Name} — Graphic & Web Designer in Bari`);
		description = T(
			`Portfolio di ${Name}, graphic e web designer a Bari: brand identity, packaging, UX/UI, web design, social e video.`,
			`Portfolio of ${Name}, graphic and web designer in Bari: brand identity, packaging, UX/UI, web design, social and video.`,
		);
	}

	const url = Site + pathOf(key, language);
	const page = {
		"@type": { project: "CreativeWork", about: "AboutPage", contact: "ContactPage", list: "CollectionPage" }[view] || "WebPage",
		name: title,
		description,
		inLanguage: language,
		image: Site + image.src,
		url,
		isPartOf: { "@id": WebsiteId },
	};
	if (view === "project") {
		page.genre = project.kind;
		page.creator = { "@id": PersonId };
		page.about = project.sector;
		page.keywords = project.scope.join(", ");
	}
	const graph = [page];
	if (view === "list") {
		const shown = projects.filter((item) => !cat || item.cats.includes(cat.id));
		graph.push({
			"@type": "ItemList",
			itemListElement: shown.map((item, index) => ({
				"@type": "ListItem",
				position: index + 1,
				name: item.name,
				url: Site + pathOf("progetto-" + item.id, language),
			})),
		});
	}
	if (view !== "home") {
		const crumbs = [{ "@type": "ListItem", position: 1, name: "Home", item: Site + pathOf("home", language) }];
		if (view === "project") {
			crumbs.push(
				{ "@type": "ListItem", position: 2, name: T("Lavori", "Work"), item: Site + pathOf("lavori", language) },
				{ "@type": "ListItem", position: 3, name: project.name, item: url },
			);
		} else {
			crumbs.push({ "@type": "ListItem", position: 2, name: title.split(" — ")[0], item: url });
		}
		graph.push({ "@type": "BreadcrumbList", itemListElement: crumbs });
	}

	return {
		title,
		description,
		image: { ...image, url: Site + image.src, alt: image.alt || title },
		url,
		locale: T("it_IT", "en_US"),
		alternates: { it: Site + pathOf(key, "it"), en: Site + pathOf(key, "en") },
		graph: { "@context": "https://schema.org", "@graph": graph },
	};
}

/** The person described on every page. */
export const PersonData = {
	"@context": "https://schema.org",
	"@type": "Person",
	"@id": PersonId,
	url: Site + "/",
	name: Name,
	jobTitle: "Graphic & Web Designer",
	address: { "@type": "PostalAddress", addressLocality: "Bari", addressRegion: "Puglia", addressCountry: "IT" },
	email: "mailto:mcarmeladesign@gmail.com",
	sameAs: ["https://www.instagram.com/mariacarmeladellorco/", "https://www.linkedin.com/in/mariacarmeladellorco/"],
	knowsAbout: ["Brand identity", "Packaging design", "UX/UI design", "Web design", "Social media design"],
};

/** The website itself, available in Italian and English, published by the person above. */
export const WebsiteData = {
	"@context": "https://schema.org",
	"@type": "WebSite",
	"@id": WebsiteId,
	url: Site + "/",
	name: Name,
	inLanguage: ["it", "en"],
	author: { "@id": PersonId },
	publisher: { "@id": PersonId },
};
