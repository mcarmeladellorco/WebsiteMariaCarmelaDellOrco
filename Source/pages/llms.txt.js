import { loadCareer, loadProjects, loadTranslations } from "../Application/Content.js";
import { Name, Site, pathOf } from "../Application/Site.js";
import { translateDeep, translateProject } from "../Application/Translate.js";

// Summary of the site for language models, in the llms.txt format (https://llmstxt.org).
export function GET() {
	const dictionary = loadTranslations();
	const projects = loadProjects().map((project) => translateProject(project, dictionary));
	const career = translateDeep(loadCareer(), dictionary);
	const lines = [
		`# ${Name}`,
		"",
		`> Portfolio of ${Name}, graphic and web designer based in Bari, Puglia, Italy. More than six years of experience in brand identity, packaging, UX/UI and web design, and social media content, for agencies, companies and private clients. The site is available in Italian and English.`,
		"",
		"## Pages",
		"",
		`- [Home](${Site}${pathOf("home", "en")}): introduction and selected work`,
		`- [About](${Site}${pathOf("chi-sono", "en")}): profile, method, education, languages and tools`,
		`- [Work](${Site}${pathOf("lavori", "en")}): all projects, with filters for brand identity and packaging, UX/UI and social`,
		`- [Contact](${Site}${pathOf("contatti", "en")}): email and social profiles`,
		`- [Italiano](${Site}${pathOf("home", "it")}): the same site in Italian`,
		"",
		"## Projects",
		"",
		...projects.map((project) => `- [${project.name}](${Site}${pathOf("progetto-" + project.id, "en")}): ${project.kind}. ${project.lead}`),
		"",
		"## Experience",
		"",
		...career.jobs.map((job) => `- ${job.r}, ${job.c} (${job.w}): ${job.d}`),
		"",
		"## Contact",
		"",
		"- Email: mcarmeladesign@gmail.com",
		"- Instagram: https://www.instagram.com/mariacarmeladellorco/",
		"- LinkedIn: https://www.linkedin.com/in/mariacarmeladellorco/",
		"",
	];
	return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
