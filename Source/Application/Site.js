export const Site = "https://mariacarmeladellorco.it";
export const Name = "Maria Carmela Dell'Orco";

/** Google Analytics 4 measurement ID; the script loads in the browser only after the visitor accepts. */
export const AnalyticsId = "G-NLDJKXLL6G";

export const Categories = [
	{ id: "brand", short: "Brand identity e packaging" },
	{ id: "uxui", short: "UX/UI" },
	{ id: "social", short: "Social" },
];

const Slugs = {
	it: { about: "chi-sono", list: "lavori", contact: "contatti" },
	en: { about: "about", list: "work", contact: "contact" },
};

/**
 * Public path of a page. The keys are the ones the client router uses:
 * home, chi-sono, contatti, lavori, lavori-<category>, progetto-<id>.
 */
export function pathOf(key, language = "it") {
	const prefix = language === "en" ? "/en" : "";
	const slug = Slugs[language];
	let match;
	if (!key || key === "home") return prefix + "/";
	if (key === "chi-sono") return `${prefix}/${slug.about}/`;
	if (key === "contatti") return `${prefix}/${slug.contact}/`;
	if (key === "lavori") return `${prefix}/${slug.list}/`;
	if ((match = key.match(/^lavori-([a-z]+)$/))) return `${prefix}/${slug.list}/${match[1]}/`;
	if ((match = key.match(/^progetto-([a-z0-9-]+)$/))) return `${prefix}/${slug.list}/${match[1]}/`;
	return prefix + "/";
}

/** Every page of the site, once per language. */
export function allPages(projects) {
	// Projects and categories share the /lavori/ level, so an id must never equal a category.
	for (const project of projects) {
		if (Categories.some((category) => category.id === project.id)) throw new Error(`Project id "${project.id}" clashes with a category`);
	}
	const keys = ["home", "chi-sono", "contatti", "lavori"];
	for (const category of Categories) keys.push("lavori-" + category.id);
	for (const project of projects) keys.push("progetto-" + project.id);
	return keys;
}
