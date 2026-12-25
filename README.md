# Palette Library

Color palettes I’ve picked up along the way 🎨

[Open the live library](https://zicx.top/palette-library) · [GitHub Pages mirror](https://cxzhou35.github.io/palette-library/) · [Collection skill](.agents/skills/collect-palette/SKILL.md)

I keep this collection to learn how colors work together and to share what I find.

## Collect with Codex

Open this repository in Codex and send a public URL, screenshot, or image with a request to collect its palette. Codex can select [`collect-palette`](.agents/skills/collect-palette/) automatically. To invoke it explicitly, try the following.

> $collect-palette Add the colors from this image to my library.

The skill checks the reference, groups colors by family and theme, skips exact duplicates, and builds the site. With write access it pushes the changes to `main` and verifies both published sites. An analysis-only request keeps the repository unchanged.

For use outside this checkout, install the [skill folder](.agents/skills/collect-palette/) under `~/.agents/skills/collect-palette/` and start a new Codex session. The optional image sampler uses Pillow. Keep private source material out of the public library.

## Blue

### Ice Blue

![Ice Blue](swatches/ice-blue.svg)

Use Mist for selected rows and Lake for links. Set body text in blue-gray and headings in Ink. Reserve Terracotta for errors and declining metrics.

[JSON](palettes/blue/ice-blue/ice-blue.json) · [CSS](css/ice-blue.css) · [SVG](swatches/ice-blue.svg) · From [SpatialPaw](https://cvlab-kaist.github.io/SpatialPaw/)

<details>
<summary>Color values and uses</summary>

| Color | Value | Use |
| --- | --- | --- |
| Snow | `#F4F8FC` | Page background without a photo |
| Mist | `#DCEAF6` | Selected rows and highlights |
| Sky | `#8EBADE` | Wordmark and decorative accents |
| Lake | `#3F6FA6` | Links and key chart series |
| Deep Blue | `#2B5383` | Hover states and key figures |
| Slate | `#64748A` | Captions and secondary text |
| Blue Gray | `#4A5868` | Body copy and descriptions |
| Ink | `#1D2733` | Headings and key text |
| Terracotta | `#B04A3C` | Errors and declines |
| Frost | `#A9C6E3` | Comparison series |
| Steel | `#8A97A8` | Baseline series |
| Glacier | `#D3DFEB` | Borders |
| Cool White | `rgba(250, 252, 254, 0.8)` | Panels |
| Snow | `rgba(244, 248, 252, 0.72)` | Sidebar |

</details>

## Explore the library

Open [Palette Library on GitHub Pages](https://cxzhou35.github.io/palette-library/) or download [index.html](index.html) and open it in a browser. The offline view supports search, color copying, contrast checks, and JSON export. Saving in the browser downloads a copy. To update GitHub, commit the palette data and generated files.

GitHub Pages serves `main` → `/docs`. The page includes the palette values, usage notes, and sources. Only place material intended for public viewing in the published page.

The 拾色 wordmark uses two glyphs from [LXGW WenKai Medium 1.530](https://github.com/lxgw/LxgwWenKai/releases/tag/v1.530) under the [SIL Open Font License](src/fonts/OFL.txt).

## Tech stack

| Layer | Tools | Purpose |
| --- | --- | --- |
| Interface | React 19 and TypeScript | Browse themes, import palettes, copy colors and preview contrast. |
| Styles and icons | Tailwind CSS 4, CSS and Lucide React | Keep the layout responsive and controls accessible by keyboard. |
| Animation | [Motion for React](https://motion.dev/docs/react) (formerly Framer Motion) | Animate the cat collecting colors, palette changes, swatch presses and copy feedback. Respect reduced motion settings. |
| Build | Vite 8 and vite-plugin-singlefile | Bundle scripts, styles and the wordmark font for offline use. |
| Data | JSON and Python 3 | Validate palettes and generate HTML, CSS variables, SVG swatches and this README. |
| Hosting | Vercel and GitHub Pages | Publish the same static files from `docs/` on `main`. |

### Development

Use Node.js 22.13 or newer and Python 3. Run `npm ci` after cloning.

- `npm run dev` starts the Vite development server. The offline download uses the last production build.
- `npm test` checks grouping, imports, contrast and CSS export.
- `npm run build` type-checks the app and regenerates the library with `build.py`.
- `npm run check` checks types and compares generated files with the working tree.
- `npm run preview` serves the built site locally.

Edit the components in `src/`, the palettes in `palettes/` and the README text in `build.py`. Commit the generated files with each change. The root `index.html` and `docs/index.html` are identical.

### Deployment

The standalone Vercel project `palette-library` publishes `docs/` from GitHub. A project route on the homepage rewrites `/palette-library` and `/palette-library/` on `zicx.top` to [the Vercel production alias](https://palette-library-eta.vercel.app/). The homepage and the library deploy independently.

## Add a palette manually

1. Use [Ice Blue](palettes/blue/ice-blue/ice-blue.json) as a template. Write labels, tags, and usage notes in English.
2. Store the file under `palettes/<family>/<theme>/<id>.json`. Use lowercase names with hyphens for paths. Choose a unique ID and match the filename to it.
3. Keep variants together under the same family and theme. Record the project in `origin` and its URL in `source`.
4. Run `npm run build`, then `npm run check`. Commit the JSON together with the updated README, CSS, SVG, and HTML.

## License and attribution

The [MIT License](LICENSE) covers all original work in this repository. You may use, modify, and redistribute it, including commercially, under the terms of that license.

Third-party materials retain their own licenses. The [LXGW WenKai font](src/fonts/OFL.txt) is licensed under the SIL Open Font License. The GitHub mark comes from [Octicons](https://github.com/primer/octicons) and its MIT notice is embedded in the HTML.

If you have a concern about attribution or permission to use your work, please [open an issue](https://github.com/cxzhou35/palette-library/issues) with a link to the item and the original source so I can review it.
