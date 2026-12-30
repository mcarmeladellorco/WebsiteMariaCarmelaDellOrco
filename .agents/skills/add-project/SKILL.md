---
name: add-project
description: Add a new project to the portfolio (content file, images, English translation, checks).
---

# Add a project

1. Create `Source/Resources/Content/Projects/NN-<id>.json`, copying the fields of an existing project (`id`, `name`, `cats`, `kind`, `sector`, `scope`, `team`, `cover`, `lead`, `year`, `pc`, `fg`, `palette`, `shots`, `stage`, `intro`, `steps`, `closing`). `NN` is the display order; rename later files when the new project is not the last. `id` is lowercase, with letters, digits and dashes only, and becomes the address `/progetti/<id>/`.
2. Put the images in `Source/Resources/Public/img` and reference them as `img/<file>` (the build adds the leading slash). Give every image a descriptive `alt` in Italian, plus its `w` and `h`.
3. Add the English version of every new Italian string (`kind`, `sector`, `scope`, `lead`, `intro`, `steps`, `closing`, `alt`) to `Source/Resources/Content/Translations.json`, keyed by the exact Italian text.
4. Run `npm run build` and `npm run check:build`.
5. Open `/progetti/<id>/` and `/en/projects/<id>/` in a browser at desktop and phone widths and check images, texts and the language switch.
6. Add an entry to `Documentation/Changelog.md` under Features.
