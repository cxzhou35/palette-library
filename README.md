# Palette Library

Color palettes I’ve picked up along the way 🎨

[Open the live library](https://zicx.top/palette-library) · [Palette gallery](GALLERY.md) · [GitHub Pages mirror](https://cxzhou35.github.io/palette-library/) · [Collection skill](.agents/skills/collect-palette/SKILL.md)

I keep this collection to learn how colors work together and to share what I find.

## Collect with Codex

Open this repository in Codex and send a public URL, screenshot, or image with a request to collect its palette. Codex can select [`collect-palette`](.agents/skills/collect-palette/) automatically. To invoke it explicitly, try the following.

> $collect-palette Add the colors from this image to my library.

The skill checks the reference, skips exact duplicates and designs a matching SVG illustration for each new palette. Variants share the illustration and render it in their own colors. With write access it pushes the changes to `main` and verifies both published sites. An analysis-only request keeps the repository unchanged.

For use outside this checkout, install the [skill folder](.agents/skills/collect-palette/) under `~/.agents/skills/collect-palette/` and start a new Codex session. The optional image sampler uses Pillow. Keep private source material out of the public library.

## Explore the library

Open [Palette Library on GitHub Pages](https://cxzhou35.github.io/palette-library/) or download [index.html](index.html) and open it in a browser. Browse the illustrated gallery or search by name, variant or color. Open a card to try its colors. Choose a swatch under Text or Background, or drag a color onto either control. Click a color in the library to copy it. The offline view also supports search and JSON export. Saving in the browser downloads a copy. To update GitHub, commit the palette data and generated files.

GitHub Pages serves `main` → `/docs`. The page includes the palette values, previews and sources. Only place material intended for public viewing in the published page.

The 拾色 wordmark uses two glyphs from [Zhi Mang Xing](https://github.com/google/fonts/tree/main/ofl/zhimangxing) under the [SIL Open Font License](src/fonts/OFL.txt). The English interface uses [Nunito](https://github.com/google/fonts/tree/main/ofl/nunito) under the [SIL Open Font License](src/fonts/nunito-OFL.txt).

## Tech stack

| Layer | Tools | Purpose |
| --- | --- | --- |
| Interface | React 19 and TypeScript | Browse palettes, import palettes, copy colors and preview color combinations. |
| Styles and icons | Tailwind CSS 4, CSS and Lucide React | Keep the layout responsive and controls accessible by keyboard. |
| Animation | [Motion for React](https://motion.dev/docs/react) (formerly Framer Motion) | Animate the cat collecting colors, palette changes and copy feedback. Respect reduced motion settings. |
| Build | Vite 8 and vite-plugin-singlefile | Bundle scripts, styles and both fonts for offline use. |
| Data | JSON and Python 3 | Validate palettes and generate HTML, CSS variables, SVG swatches, the gallery and this README. |
| Hosting | Vercel and GitHub Pages | Publish the same static files from `docs/` on `main`. |

### Development

Use Node.js 22.13 or newer and Python 3. Run `npm ci` after cloning.

- `npm run dev` starts the Vite development server. The offline download uses the last production build.
- `npm test` checks grouping, imports, luminance and CSS export.
- `npm run build` type-checks the app and regenerates the library with `build.py`.
- `npm run check` checks types and compares generated files with the working tree.
- `npm run preview` serves the built site locally.

Edit the components in `src/`, the palettes in `palettes/` and the README and gallery templates in `build.py`. Commit the generated files with each change. The root `index.html` and `docs/index.html` are identical.

### Deployment

The standalone Vercel project `palette-library` publishes `docs/` from GitHub. A project route on the homepage rewrites `/palette-library` and `/palette-library/` on `zicx.top` to [the Vercel production alias](https://palette-library-eta.vercel.app/). The homepage and the library deploy independently.

## Add a palette manually

1. Start with [Nord](palettes/nord/nord.json) or [Catppuccin Latte](palettes/catppuccin/latte.json). Use the palette’s own name and English descriptions.
2. Store each palette in `palettes/<name>/<name>.json`. For a named variant, set `subtitle` and use `palettes/<name>/<variant>.json`. Use lowercase ASCII paths with hyphens.
3. Keep each `id` unique and stable for CSS variables and exports. Include attribution in `origin`, a public URL in `source` and searchable tags for style, lightness and source type.
4. Run `npm run build`, then `npm run check`. Commit the JSON together with the updated `GALLERY.md`, CSS, SVG and HTML files.

## License and attribution

The [MIT License](LICENSE) covers all original work in this repository. You may use, modify, and redistribute it, including commercially, under the terms of that license.

Third-party materials retain their own licenses. The [Zhi Mang Xing font](src/fonts/OFL.txt) is licensed under the SIL Open Font License. The GitHub mark comes from [Octicons](https://github.com/primer/octicons) and its MIT notice is embedded in the HTML.

If you have a concern about attribution or permission to use your work, please [open an issue](https://github.com/cxzhou35/palette-library/issues) with a link to the item and the original source so I can review it.
