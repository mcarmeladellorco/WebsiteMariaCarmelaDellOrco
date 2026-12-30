# Project instructions

Personal portfolio website of Maria Carmela Dell'Orco, published at https://mariacarmeladellorco.it on GitHub Pages. It is a static Astro site: every page (Italian and English) is generated at build time with its own address, title, description, canonical link, language alternates and structured data, and the interactive interface then takes over in the browser.

## Branch workflow

- Use `Develop` for development.
- Use `Deploy` for what is published. A push to `Deploy` runs `.github/workflows/deploy.yml`, which builds the site and publishes `Output/Static` to GitHub Pages. GitHub Pages must use the source "GitHub Actions".
- Merge `Develop` into `Deploy` only when the user explicitly requests a release, with `git merge --no-ff Develop`.
- Keep application source changes on `Develop`. Do not edit generated files, and never commit `Output`.
- `CNAME` lives in `Source/Resources/Public`; it must stay there so that every build keeps the custom domain.
- Preserve published history unless the user explicitly requests otherwise. After release work, return the local checkout to `Develop`.
- Use npm and the committed `package-lock.json` for dependency installation (`npm ci`).
- Before a release, set `version` in `package.json` on `Develop` and describe the release in `Documentation/Changelog.md`. The version is shown in the site footer.

## Working rules

- Complete related changes before the final verification session.
- Commit or push only when the user explicitly asks for it. Finishing a task, or the user liking the result, is not a request: leave the changes uncommitted, report them, and wait. A request covers only the changes it refers to, not later ones.
- When asked, commit distinct topics separately on `Develop`; push to `origin` only if the request includes pushing.
- Commit messages, pull request texts, file contents and repository history must never mention Claude, an AI assistant or any generated-by note, and commits carry no co-author trailer. Commits are authored as Maria Carmela Dell'Orco.
- Write commit messages in Italian, short and in the imperative or descriptive form ("Aggiunge la pagina ...").
- Use English for source code, comments, logs, and documentation; retain localized interface text (Italian is the source language, English is a translation).
- Use readable code, explicit control flow, concise purpose-focused comments, and tabs displayed at four columns. Respect format and tool conventions.
- Organize source code under `Source/Application`, `Source/Interface`, and `Source/Resources`; use complete, capitalized names except for tool-defined conventions (`Source/pages` is required by Astro).
- Keep generated builds, caches, and test output under ignored `Output`; never commit validation reports or checksums.
- Maintain `Documentation/Changelog.md` with newest releases first and Features, BugFix, Resources, and Known issues sections.
- After changing the site, run `npm run build` and `npm run check:build`; also open the changed pages in a browser at desktop and phone widths.

## Structure

- `Source/Application`: build-time logic. `Content.js` loads the content, `Site.js` defines the addresses, `Seo.js` builds titles, descriptions and structured data, `Translate.js` produces the English pages, `StaticContent.js` writes the page text and links into the HTML, `LastModified.js` gives the dates used by the sitemap.
- `Source/Interface/Layouts/Page.astro`: the one page template used by every address.
- `Source/Interface/Components`: the markup of each section, as HTML partials. Italian text is translated at build time through `Translations.json`.
- `Source/Interface/Scripts`: the browser application, split in numbered parts that `Tools/ApplicationPlugin.mjs` joins in name order inside one shared scope. Keep the numbering when adding a part.
- `Source/Interface/Styles`: the stylesheet, split in numbered parts imported by `Site.css`.
- `Source/Resources/Content`: `Projects/NN-<id>.json` (one file per project, the number is the display order), `Translations.json` (English text keyed by the exact Italian text), `SmallTiles.json`.
- `Source/Resources/Public`: files copied as they are to the site root (`img`, `tiles`, `fonts`, `favicon.svg`, `robots.txt`, `CNAME`, `.nojekyll`). Always reference them with an absolute path such as `/img/photo.jpg`, because pages live at different depths.
- Analytics: `AnalyticsId` in `Source/Application/Site.js`; the browser part is `Scripts/21-Analytics.js` (consent banner, Google Analytics loaded only after consent, one page view per page change through `trackPage`). Keep the privacy notice in `Scripts/20-Call-To-Action.js` aligned with what is collected.
- `Source/pages`: Astro routes. Italian at the root, English under `en/`; `sitemap.xml.js` lists every page with its language alternates.
- `Tools`: build helpers and `Verify.mjs`, which checks the built pages.

## Addresses

- Italian: `/`, `/chi-sono/`, `/contatti/`, `/lavori/`, `/lavori/<category>/`, `/lavori/<id>/`.
- English: `/en/`, `/en/about/`, `/en/contact/`, `/en/work/`, `/en/work/<category>/`, `/en/work/<id>/`.
- Keep `Source/Application/Site.js` and the router in `Source/Interface/Scripts/08-Router.js` in agreement when an address changes, and keep `Seo.js` and the `seo()` function of the router equal: the first writes the tags at build time, the second rewrites them while navigating.

## SEO rules

- Every page needs a unique title and description, a canonical link, `hreflang` alternates, Open Graph and Twitter tags, and structured data. `npm run check:build` fails when one is missing.
- Every image needs a descriptive `alt` in Italian and an English translation.
- A new page must be added to the sitemap and have its text in the HTML through `StaticContent.js`.

## Agent skills

- Repository skills live in `.agents/skills/<name>/SKILL.md`, in the shared Agent Skills format, so that any coding agent can use them. Read the matching skill before starting its task.
- `add-project`: add a new project to the portfolio with its images, translations and checks.
