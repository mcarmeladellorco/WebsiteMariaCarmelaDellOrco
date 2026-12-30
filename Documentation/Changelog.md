# Changelog

## 2.3.3

### BugFix

- The home card now says "5 ambiti", matching the services list.

## 2.3.2

### Features

- Rewritten the introductory text of the About page, in Italian and English, and removed the years of experience from the visible text of the home and About pages.
- The version number is no longer shown in the site footer.

## 2.3.1

### Features

- The service rows on the home page no longer change colour or weight when the pointer passes over them or when they are tapped, on any device.

## 2.3.0

### Features

- The header now shows the logo with the glasses instead of the teal dot and the name; the light version of the logo appears over dark backgrounds and in the dark theme.
- The favicon is now the glasses of the logo, in gold on dark green, also as `favicon.ico`, a 32 px PNG and the Apple touch icon.
- On the home page, the dash and the "Graphic & web designer" line above the title were removed.
- On phones and tablets (up to 900 px), the project cards on the home page now pile up as they do on desktop: each card sticks at the top while the next one slides over it, instead of sitting one under the other.

### BugFix

- The circular badge next to the illustration on the home page now has a dot between UX/UI and Brand, like between the other words. The text of the badge that was already cut off ("Social") was removed and the letter spacing adjusted so the words fit the circle. The text is now centred in the black disc, which was slightly taller than wide.

### Known issues

- The tagline of the logo ("graphic & web designer") is very small at the size of the header.

## 2.2.0

### Features

- Added Google Analytics 4 to see where visits come from and which pages are viewed. It stays off until the visitor accepts: before that, nothing is loaded from Google and no cookie is set.
- A small banner asks for the choice with one short line and two equal buttons, Decline and Accept, in Italian and English. The choice is remembered for six months.
- A cookie icon in the footer reopens the choice at any time; declining after accepting stops the measurement and removes the Google cookies.
- Every page change inside the site, including the back button, is counted as one page view with its own address and title. Google advertising features are not used.
- The privacy notice now describes the analytics, the cookies and the retention.

### Resources

- The measurement ID lives in `Source/Application/Site.js`, and `npm run check:build` now verifies that no built page loads Google before consent.

### Known issues

- In Google Analytics, the enhanced measurement option "Page changes based on browser history events" must be switched off, otherwise every page change is counted twice.
- Legal data for the privacy notice (VAT number or address of the data controller) is still to be added.

## 2.1.0

### Features

- The text of every page and its links are now written in the HTML itself, so search engines and readers without JavaScript see the real content, with the right main heading and working links between pages. The interface looks and behaves as before.
- Added `llms.txt`, a short English summary of the site, its pages and projects, for AI assistants and search tools.
- The sitemap now gives the last modification date of every page.
- The structured data describes the person and the website as linked items, and every page and project points to them; social previews now carry a description of the image.
- Project pages now live under the work list: `/lavori/<id>/` in Italian and `/en/work/<id>/` in English, instead of `/progetti/<id>/` and `/en/projects/<id>/`.
- The footer shows the version of the site.

### Resources

- Recompressed the 65 project images where it saves at least a fifth of the size without a visible change, and optimised the PNG illustrations without losing any pixel; the videos were already efficient and are untouched.
- Added the versioned changelog structure and the release rule to `AGENTS.md`.

### BugFix

- The first main heading in the HTML of every page is now the heading of that page instead of the home one, and the menu links are real addresses instead of `#`.

### Known issues

- The old `/progetti/...` addresses are no longer available and do not redirect.
- Some project titles are still identical in Italian and English, and the Builda title is long for search results.
- Legal data for the privacy page and the results lines of some projects are still to be added.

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
