# Palette Library

Browse by color family and theme. Each theme can include variants from several sources.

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

## Add a palette

1. Use [Ice Blue](palettes/blue/ice-blue/ice-blue.json) as a template. Write labels, tags, and usage notes in English.
2. Store the file under `palettes/<family>/<theme>/<id>.json`. Use lowercase names with hyphens for paths. Choose a unique ID and match the filename to it.
3. Keep variants together under the same family and theme. Record the project in `origin` and its URL in `source`.
4. Run `python3 build.py`, then `python3 build.py --check`. Commit the JSON together with the updated README, CSS, SVG, and HTML.
