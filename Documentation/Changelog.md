# Changelog

## 2.0.0

### Features

- The site is now built with Astro: every page has its own real address, in Italian and in English (for example `/progetti/pluma/` and `/en/projects/pluma/`), instead of a single page with addresses after a `#`.
- Each page has its own title, description, canonical link, language alternates, Open Graph tags and structured data in the HTML itself, so search engines read them without running scripts.
- Added a sitemap with the language alternates of every page, a 404 page, and a text version of every page for readers without JavaScript.
- Navigation, language switch, animations and layout are unchanged.

### Resources

- Split the single page into components, numbered scripts and stylesheets, one content file per project and one translations file, under `Source/Application`, `Source/Interface` and `Source/Resources`.
- Added `AGENTS.md`, the add-project agent skill and `npm run check:build`, which verifies every built page.

### BugFix

- Removed a stray closing brace in the responsive stylesheet that made a browser ignore one rule; the rule was dropped, so the layout stays as it was.
- The English titles of the project categories are now translated.

### Known issues

- Legal data for the privacy page is still to be added.
- The results lines of some projects are still to be written.

## 1.0.0

### Features

- First publication of the portfolio on GitHub Pages with the custom domain mariacarmeladellorco.it.
