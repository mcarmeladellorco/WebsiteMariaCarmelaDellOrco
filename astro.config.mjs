import { defineConfig } from "astro/config";
import { applicationPlugin } from "./Tools/ApplicationPlugin.mjs";

// Static site published on GitHub Pages with a custom domain.
export default defineConfig({
	site: "https://mariacarmeladellorco.it",
	srcDir: "./Source",
	publicDir: "./Source/Resources/Public",
	outDir: "./Output/Static",
	cacheDir: "./Output/Cache",
	trailingSlash: "always",
	build: { format: "directory" },
	devToolbar: { enabled: false },
	vite: { plugins: [applicationPlugin()] },
});
