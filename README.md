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

### Polar Blue

![Polar Blue](swatches/polar-blue.svg)

Set Nord 4 on Nord 0 and use Nord 8 for links. Save the warmer Aurora accents for feedback and warnings.

[JSON](palettes/blue/polar-blue/polar-blue.json) · [CSS](css/polar-blue.css) · [SVG](swatches/polar-blue.svg) · From [Nord](https://www.nordtheme.com/docs/colors-and-palettes)

<details>
<summary>Color values and uses</summary>

| Color | Value | Use |
| --- | --- | --- |
| Nord 0 | `#2E3440` | Polar Night · Editor background |
| Nord 1 | `#3B4252` | Polar Night · Raised panels |
| Nord 3 | `#4C566A` | Polar Night · Dividers |
| Nord 4 | `#D8DEE9` | Snow Storm · Body text |
| Nord 7 | `#8FBCBB` | Frost · Secondary accents |
| Nord 8 | `#88C0D0` | Frost · Links and focus |
| Nord 9 | `#81A1C1` | Frost · Keywords |
| Nord 10 | `#5E81AC` | Frost · Functions |
| Nord 2 | `#434C5E` | Polar Night · Selection |
| Nord 5 | `#E5E9F0` | Snow Storm · Secondary headings |
| Nord 6 | `#ECEFF4` | Snow Storm · Headings |
| Nord 11 | `#BF616A` | Aurora · Errors |
| Nord 12 | `#D08770` | Aurora · Advanced warnings |
| Nord 13 | `#EBCB8B` | Aurora · Warnings |
| Nord 14 | `#A3BE8C` | Aurora · Success states |
| Nord 15 | `#B48EAD` | Aurora · Numbers |

</details>

## Green

### Woodland Green

![Woodland Green](swatches/woodland-green-dark-hard.svg)

Use the high-contrast canvas for dense code. Mark functions in Green and strings in Aqua.

[JSON](palettes/green/woodland-green/woodland-green-dark-hard.json) · [CSS](css/woodland-green-dark-hard.css) · [SVG](swatches/woodland-green-dark-hard.svg) · From [Everforest Dark Hard](https://github.com/sainnhe/everforest/blob/master/autoload/everforest.vim)

<details>
<summary>Color values and uses</summary>

| Color | Value | Use |
| --- | --- | --- |
| Background | `#272E33` | Editor background |
| Foreground | `#D3C6AA` | Body text / Neutral status |
| Green | `#A7C080` | Functions / Normal status |
| Aqua | `#83C092` | Strings |
| Blue | `#7FBBB3` | Links |
| Purple | `#D699B6` | Numbers |
| Orange | `#E69875` | Operators |
| Red | `#E67E80` | Errors / Alert status |
| BG Dim | `#1E2326` | Dimmed panels |
| BG1 | `#2E383C` | Active line |
| BG2 | `#374145` | Selected menu item |
| BG3 | `#414B50` | Raised controls |
| BG4 | `#495156` | Dividers |
| BG5 | `#4F5B58` | Inactive boundaries |
| BG Visual | `#4C3743` | Visual selection |
| BG Red | `#493B40` | Error background |
| BG Yellow | `#45443C` | Warning background |
| BG Green | `#3C4841` | Added lines |
| BG Blue | `#384B55` | Information background |
| BG Purple | `#463F48` | Hint background |
| Yellow | `#DBBC7F` | Types |
| Grey0 | `#7A8478` | Line numbers |
| Grey1 | `#859289` | Comments |
| Grey2 | `#9DA9A0` | Secondary labels |

</details>

![Woodland Green](swatches/woodland-green-dark-medium.svg)

Keep long passages in Foreground. Use Green for functions and Blue for links.

[JSON](palettes/green/woodland-green/woodland-green-dark-medium.json) · [CSS](css/woodland-green-dark-medium.css) · [SVG](swatches/woodland-green-dark-medium.svg) · From [Everforest Dark Medium](https://github.com/sainnhe/everforest/blob/master/autoload/everforest.vim)

<details>
<summary>Color values and uses</summary>

| Color | Value | Use |
| --- | --- | --- |
| Background | `#2D353B` | Editor background |
| Foreground | `#D3C6AA` | Body text / Neutral status |
| Green | `#A7C080` | Functions / Normal status |
| Aqua | `#83C092` | Strings |
| Blue | `#7FBBB3` | Links |
| Purple | `#D699B6` | Numbers |
| Orange | `#E69875` | Operators |
| Red | `#E67E80` | Errors / Alert status |
| BG Dim | `#232A2E` | Dimmed panels |
| BG1 | `#343F44` | Active line |
| BG2 | `#3D484D` | Selected menu item |
| BG3 | `#475258` | Raised controls |
| BG4 | `#4F585E` | Dividers |
| BG5 | `#56635F` | Inactive boundaries |
| BG Visual | `#543A48` | Visual selection |
| BG Red | `#514045` | Error background |
| BG Yellow | `#4D4C43` | Warning background |
| BG Green | `#425047` | Added lines |
| BG Blue | `#3A515D` | Information background |
| BG Purple | `#4A444E` | Hint background |
| Yellow | `#DBBC7F` | Types |
| Grey0 | `#7A8478` | Line numbers |
| Grey1 | `#859289` | Comments |
| Grey2 | `#9DA9A0` | Secondary labels |

</details>

![Woodland Green](swatches/woodland-green-dark-soft.svg)

Separate the active line from the softer canvas with BG1. Use Yellow for types and Purple for numbers.

[JSON](palettes/green/woodland-green/woodland-green-dark-soft.json) · [CSS](css/woodland-green-dark-soft.css) · [SVG](swatches/woodland-green-dark-soft.svg) · From [Everforest Dark Soft](https://github.com/sainnhe/everforest/blob/master/autoload/everforest.vim)

<details>
<summary>Color values and uses</summary>

| Color | Value | Use |
| --- | --- | --- |
| Background | `#333C43` | Editor background |
| Foreground | `#D3C6AA` | Body text / Neutral status |
| Green | `#A7C080` | Functions / Normal status |
| Aqua | `#83C092` | Strings |
| Blue | `#7FBBB3` | Links |
| Purple | `#D699B6` | Numbers |
| Orange | `#E69875` | Operators |
| Red | `#E67E80` | Errors / Alert status |
| BG Dim | `#293136` | Dimmed panels |
| BG1 | `#3A464C` | Active line |
| BG2 | `#434F55` | Selected menu item |
| BG3 | `#4D5960` | Raised controls |
| BG4 | `#555F66` | Dividers |
| BG5 | `#5D6B66` | Inactive boundaries |
| BG Visual | `#5C3F4F` | Visual selection |
| BG Red | `#59464C` | Error background |
| BG Yellow | `#55544A` | Warning background |
| BG Green | `#48584E` | Added lines |
| BG Blue | `#3F5865` | Information background |
| BG Purple | `#4E4953` | Hint background |
| Yellow | `#DBBC7F` | Types |
| Grey0 | `#7A8478` | Line numbers |
| Grey1 | `#859289` | Comments |
| Grey2 | `#9DA9A0` | Secondary labels |

</details>

![Woodland Green](swatches/woodland-green-light-hard.svg)

Use the high-contrast canvas for dense code. Mark functions in Green and strings in Aqua.

[JSON](palettes/green/woodland-green/woodland-green-light-hard.json) · [CSS](css/woodland-green-light-hard.css) · [SVG](swatches/woodland-green-light-hard.svg) · From [Everforest Light Hard](https://github.com/sainnhe/everforest/blob/master/autoload/everforest.vim)

<details>
<summary>Color values and uses</summary>

| Color | Value | Use |
| --- | --- | --- |
| Background | `#FFFBEF` | Editor background |
| Foreground | `#5C6A72` | Body text |
| Green | `#8DA101` | Functions |
| Aqua | `#35A77C` | Strings |
| Blue | `#3A94C5` | Links |
| Purple | `#DF69BA` | Numbers |
| Orange | `#F57D26` | Operators |
| Red | `#F85552` | Errors |
| BG Dim | `#F2EFDF` | Dimmed panels / Selected menu item |
| BG1 | `#F8F5E4` | Active line |
| BG3 | `#EDEADA` | Raised controls |
| BG4 | `#E8E5D5` | Dividers |
| BG5 | `#BEC5B2` | Inactive boundaries |
| BG Visual | `#F0F2D4` | Visual selection |
| BG Red | `#FFE7DE` | Error background |
| BG Yellow | `#FEF2D5` | Warning background |
| BG Green | `#F3F5D9` | Added lines |
| BG Blue | `#ECF5ED` | Information background |
| BG Purple | `#FCECED` | Hint background |
| Yellow | `#DFA000` | Types |
| Grey0 | `#A6B0A0` | Line numbers |
| Grey1 | `#939F91` | Comments |
| Grey2 | `#829181` | Secondary labels |
| Status 1 | `#93B259` | Normal status |
| Status 2 | `#708089` | Neutral status |
| Status 3 | `#E66868` | Alert status |

</details>

![Woodland Green](swatches/woodland-green-light-medium.svg)

Keep long passages in Foreground. Use Green for functions and Blue for links.

[JSON](palettes/green/woodland-green/woodland-green-light-medium.json) · [CSS](css/woodland-green-light-medium.css) · [SVG](swatches/woodland-green-light-medium.svg) · From [Everforest Light Medium](https://github.com/sainnhe/everforest/blob/master/autoload/everforest.vim)

<details>
<summary>Color values and uses</summary>

| Color | Value | Use |
| --- | --- | --- |
| Background | `#FDF6E3` | Editor background |
| Foreground | `#5C6A72` | Body text |
| Green | `#8DA101` | Functions |
| Aqua | `#35A77C` | Strings |
| Blue | `#3A94C5` | Links |
| Purple | `#DF69BA` | Numbers |
| Orange | `#F57D26` | Operators |
| Red | `#F85552` | Errors |
| BG Dim | `#EFEBD4` | Dimmed panels / Selected menu item |
| BG1 | `#F4F0D9` | Active line |
| BG3 | `#E6E2CC` | Raised controls |
| BG4 | `#E0DCC7` | Dividers |
| BG5 | `#BDC3AF` | Inactive boundaries |
| BG Visual | `#EAEDC8` | Visual selection |
| BG Red | `#FDE3DA` | Error background |
| BG Yellow | `#FAEDCD` | Warning background |
| BG Green | `#F0F1D2` | Added lines |
| BG Blue | `#E9F0E9` | Information background |
| BG Purple | `#FAE8E2` | Hint background |
| Yellow | `#DFA000` | Types |
| Grey0 | `#A6B0A0` | Line numbers |
| Grey1 | `#939F91` | Comments |
| Grey2 | `#829181` | Secondary labels |
| Status 1 | `#93B259` | Normal status |
| Status 2 | `#708089` | Neutral status |
| Status 3 | `#E66868` | Alert status |

</details>

![Woodland Green](swatches/woodland-green-light-soft.svg)

Separate the active line from the softer canvas with BG1. Use Yellow for types and Purple for numbers.

[JSON](palettes/green/woodland-green/woodland-green-light-soft.json) · [CSS](css/woodland-green-light-soft.css) · [SVG](swatches/woodland-green-light-soft.svg) · From [Everforest Light Soft](https://github.com/sainnhe/everforest/blob/master/autoload/everforest.vim)

<details>
<summary>Color values and uses</summary>

| Color | Value | Use |
| --- | --- | --- |
| Background | `#F3EAD3` | Editor background |
| Foreground | `#5C6A72` | Body text |
| Green | `#8DA101` | Functions |
| Aqua | `#35A77C` | Strings |
| Blue | `#3A94C5` | Links |
| Purple | `#DF69BA` | Numbers |
| Orange | `#F57D26` | Operators |
| Red | `#F85552` | Errors |
| BG Dim | `#E5DFC5` | Dimmed panels / Selected menu item |
| BG1 | `#EAE4CA` | Active line |
| BG3 | `#DDD8BE` | Raised controls |
| BG4 | `#D8D3BA` | Dividers |
| BG5 | `#B9C0AB` | Inactive boundaries |
| BG Visual | `#E1E4BD` | Visual selection |
| BG Red | `#FADBD0` | Error background |
| BG Yellow | `#F1E4C5` | Warning background |
| BG Green | `#E5E6C5` | Added lines |
| BG Blue | `#E1E7DD` | Information background |
| BG Purple | `#F1DDD4` | Hint background |
| Yellow | `#DFA000` | Types |
| Grey0 | `#A6B0A0` | Line numbers |
| Grey1 | `#939F91` | Comments |
| Grey2 | `#829181` | Secondary labels |
| Status 1 | `#93B259` | Normal status |
| Status 2 | `#708089` | Neutral status |
| Status 3 | `#E66868` | Alert status |

</details>

## Multicolor

### Soft Pastels

![Soft Pastels](swatches/soft-pastels-frappe.svg)

Pair Text with the muted blue-gray Base. Give selected rows a Surface 2 fill and use Lavender for focus.

[JSON](palettes/multicolor/soft-pastels/soft-pastels-frappe.json) · [CSS](css/soft-pastels-frappe.css) · [SVG](swatches/soft-pastels-frappe.svg) · From [Catppuccin Frappé](https://catppuccin.com/palette/)

<details>
<summary>Color values and uses</summary>

| Color | Value | Use |
| --- | --- | --- |
| Base | `#303446` | Editor background |
| Text | `#C6D0F5` | Body text |
| Mauve | `#CA9EE6` | Keywords |
| Blue | `#8CAAEE` | Links and functions |
| Teal | `#81C8BE` | Hints |
| Green | `#A6D189` | Strings and success states |
| Peach | `#EF9F76` | Numbers |
| Pink | `#F4B8E4` | Decorative details |
| Rosewater | `#F2D5CF` | Cursor |
| Flamingo | `#EEBEBE` | Secondary highlights |
| Red | `#E78284` | Errors |
| Maroon | `#EA999C` | Deleted text |
| Yellow | `#E5C890` | Warnings |
| Sky | `#99D1DB` | Informational badges |
| Sapphire | `#85C1DC` | Operators |
| Lavender | `#BABBF1` | Active borders |
| Subtext 1 | `#B5BFE2` | Secondary text |
| Subtext 0 | `#A5ADCE` | Captions |
| Overlay 2 | `#949CBB` | Inactive labels |
| Overlay 1 | `#838BA7` | Comments |
| Overlay 0 | `#737994` | Disabled controls |
| Surface 2 | `#626880` | Selection |
| Surface 1 | `#51576D` | Raised controls |
| Surface 0 | `#414559` | Cards |
| Mantle | `#292C3C` | Sidebars |
| Crust | `#232634` | Outer frame |

</details>

![Soft Pastels](swatches/soft-pastels-latte.svg)

Set Text on Base for a light canvas. Use Blue for links and Mauve for keywords.

[JSON](palettes/multicolor/soft-pastels/soft-pastels-latte.json) · [CSS](css/soft-pastels-latte.css) · [SVG](swatches/soft-pastels-latte.svg) · From [Catppuccin Latte](https://catppuccin.com/palette/)

<details>
<summary>Color values and uses</summary>

| Color | Value | Use |
| --- | --- | --- |
| Base | `#EFF1F5` | Editor background |
| Text | `#4C4F69` | Body text |
| Mauve | `#8839EF` | Keywords |
| Blue | `#1E66F5` | Links and functions |
| Teal | `#179299` | Hints |
| Green | `#40A02B` | Strings and success states |
| Peach | `#FE640B` | Numbers |
| Pink | `#EA76CB` | Decorative details |
| Rosewater | `#DC8A78` | Cursor |
| Flamingo | `#DD7878` | Secondary highlights |
| Red | `#D20F39` | Errors |
| Maroon | `#E64553` | Deleted text |
| Yellow | `#DF8E1D` | Warnings |
| Sky | `#04A5E5` | Informational badges |
| Sapphire | `#209FB5` | Operators |
| Lavender | `#7287FD` | Active borders |
| Subtext 1 | `#5C5F77` | Secondary text |
| Subtext 0 | `#6C6F85` | Captions |
| Overlay 2 | `#7C7F93` | Inactive labels |
| Overlay 1 | `#8C8FA1` | Comments |
| Overlay 0 | `#9CA0B0` | Disabled controls |
| Surface 2 | `#ACB0BE` | Selection |
| Surface 1 | `#BCC0CC` | Raised controls |
| Surface 0 | `#CCD0DA` | Cards |
| Mantle | `#E6E9EF` | Sidebars |
| Crust | `#DCE0E8` | Outer frame |

</details>

![Soft Pastels](swatches/soft-pastels-macchiato.svg)

Use Mantle for the sidebar and Base for the editor. Keep Peach for numbers and Green for strings.

[JSON](palettes/multicolor/soft-pastels/soft-pastels-macchiato.json) · [CSS](css/soft-pastels-macchiato.css) · [SVG](swatches/soft-pastels-macchiato.svg) · From [Catppuccin Macchiato](https://catppuccin.com/palette/)

<details>
<summary>Color values and uses</summary>

| Color | Value | Use |
| --- | --- | --- |
| Base | `#24273A` | Editor background |
| Text | `#CAD3F5` | Body text |
| Mauve | `#C6A0F6` | Keywords |
| Blue | `#8AADF4` | Links and functions |
| Teal | `#8BD5CA` | Hints |
| Green | `#A6DA95` | Strings and success states |
| Peach | `#F5A97F` | Numbers |
| Pink | `#F5BDE6` | Decorative details |
| Rosewater | `#F4DBD6` | Cursor |
| Flamingo | `#F0C6C6` | Secondary highlights |
| Red | `#ED8796` | Errors |
| Maroon | `#EE99A0` | Deleted text |
| Yellow | `#EED49F` | Warnings |
| Sky | `#91D7E3` | Informational badges |
| Sapphire | `#7DC4E4` | Operators |
| Lavender | `#B7BDF8` | Active borders |
| Subtext 1 | `#B8C0E0` | Secondary text |
| Subtext 0 | `#A5ADCB` | Captions |
| Overlay 2 | `#939AB7` | Inactive labels |
| Overlay 1 | `#8087A2` | Comments |
| Overlay 0 | `#6E738D` | Disabled controls |
| Surface 2 | `#5B6078` | Selection |
| Surface 1 | `#494D64` | Raised controls |
| Surface 0 | `#363A4F` | Cards |
| Mantle | `#1E2030` | Sidebars |
| Crust | `#181926` | Outer frame |

</details>

![Soft Pastels](swatches/soft-pastels-mocha.svg)

Frame the dark Base with Crust. Use Rosewater for the cursor and Blue for functions.

[JSON](palettes/multicolor/soft-pastels/soft-pastels-mocha.json) · [CSS](css/soft-pastels-mocha.css) · [SVG](swatches/soft-pastels-mocha.svg) · From [Catppuccin Mocha](https://catppuccin.com/palette/)

<details>
<summary>Color values and uses</summary>

| Color | Value | Use |
| --- | --- | --- |
| Base | `#1E1E2E` | Editor background |
| Text | `#CDD6F4` | Body text |
| Mauve | `#CBA6F7` | Keywords |
| Blue | `#89B4FA` | Links and functions |
| Teal | `#94E2D5` | Hints |
| Green | `#A6E3A1` | Strings and success states |
| Peach | `#FAB387` | Numbers |
| Pink | `#F5C2E7` | Decorative details |
| Rosewater | `#F5E0DC` | Cursor |
| Flamingo | `#F2CDCD` | Secondary highlights |
| Red | `#F38BA8` | Errors |
| Maroon | `#EBA0AC` | Deleted text |
| Yellow | `#F9E2AF` | Warnings |
| Sky | `#89DCEB` | Informational badges |
| Sapphire | `#74C7EC` | Operators |
| Lavender | `#B4BEFE` | Active borders |
| Subtext 1 | `#BAC2DE` | Secondary text |
| Subtext 0 | `#A6ADC8` | Captions |
| Overlay 2 | `#9399B2` | Inactive labels |
| Overlay 1 | `#7F849C` | Comments |
| Overlay 0 | `#6C7086` | Disabled controls |
| Surface 2 | `#585B70` | Selection |
| Surface 1 | `#45475A` | Raised controls |
| Surface 0 | `#313244` | Cards |
| Mantle | `#181825` | Sidebars |
| Crust | `#11111B` | Outer frame |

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
