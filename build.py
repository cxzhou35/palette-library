"""Build the React app, offline library, palette assets, README and gallery."""
import argparse
import subprocess
import unicodedata
from base64 import b64encode
import json
import re
from html import escape
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parent
ID = re.compile(r"[a-z][a-z0-9-]{0,60}")
HEX = re.compile(r"#[0-9a-fA-F]{6}")


def folder_name(label):
    plain = "".join(c for c in unicodedata.normalize("NFD", label) if not unicodedata.combining(c))
    if not re.fullmatch(r"[A-Za-z0-9]+(?:[ -][A-Za-z0-9]+)*", plain):
        raise ValueError(f"Use letters, numbers, spaces or hyphens in palette and variant names: {label!r}")
    return plain.lower().replace(" ", "-")


def card_path(card):
    name = folder_name(card["name"])
    variant = folder_name(card.get("subtitle") or card["name"])
    return ROOT / "palettes" / name / f"{variant}.json"


def load_card(path, card=None):
    if card is None:
        card = json.loads(path.read_text(encoding="utf-8"))
    if not ID.fullmatch(card["id"]):
        raise ValueError(f"{path}: invalid palette ID")
    if path != card_path(card):
        raise ValueError(f"{path}: expected {card_path(card)} for this palette and variant")
    if not card["name"].strip() or not 1 <= len(card["colors"]) <= 100:
        raise ValueError(f"{path}: provide a name and 1–100 colors")
    if len(card.get("extras", [])) > 100:
        raise ValueError(f"{path}: too many extras")
    if card.get("source"):
        url = urlparse(card["source"])
        if url.scheme not in ("https", "http") or not url.netloc:
            raise ValueError(f"{path}: invalid source")
    keys = set()
    for c in card["colors"] + card.get("extras", []):
        if not ID.fullmatch(c["key"]) or c["key"] in keys:
            raise ValueError(f"{path}: invalid or repeated color key")
        keys.add(c["key"])
        if not HEX.fullmatch(c["value"]) or not 0 <= c.get("alpha", 1) <= 1:
            raise ValueError(f"{path}: invalid color or opacity")
    return card


def css_value(c):
    if "alpha" not in c:
        return c["value"]
    r, g, b = bytes.fromhex(c["value"][1:])
    return f'rgba({r}, {g}, {b}, {c["alpha"]})'


def preview(colors):
    width = 1120
    rows = (len(colors) + 7) // 8
    height = rows * 160
    parts = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} {height}" width="{width}" height="{height}">',
             '<rect width="100%" height="100%" fill="white"/>']
    for i, c in enumerate(colors):
        row, col = divmod(i, 8)
        step = width / min(8, len(colors) - row * 8)
        x, y = col * step, row * 160
        parts.append(f'<rect x="{x}" y="{y}" width="{step}" height="110" fill="{c["value"]}" fill-opacity="{c.get("alpha",1)}"/>')
        parts.append(f'<text x="{x+step/2}" y="{y+140}" text-anchor="middle" fill="#1D2733" font-family="monospace" font-size="19">{escape(c["value"])}</text>')
    return "\n".join(parts + ["</svg>", ""])


def generate():
    cards = [load_card(path) for path in sorted((ROOT / "palettes").rglob("*.json"))]
    if not cards:
        raise ValueError("No palette found")
    if len({p["id"] for p in cards}) != len(cards):
        raise ValueError("Use a distinct id for each palette")
    subprocess.run(["npm", "run", "bundle"], cwd=ROOT, check=True)
    template = (ROOT / ".browser-build/index.html").read_text(encoding="utf-8")
    if template.count("__PALETTES__") != 1:
        raise ValueError("Template is missing its unique data placeholder")
    data = json.dumps(cards, ensure_ascii=False).replace("<", r"\u003c")
    icon = (ROOT / "src/favicon.svg").read_bytes()
    page = template.replace("__FAVICON__", b64encode(icon).decode("ascii"))
    notices = [ROOT / "LICENSE", ROOT / "src/octicons-license.txt", ROOT / "src/fonts/OFL.txt", ROOT / "src/fonts/nunito-OFL.txt"]
    for package in ("react", "react-dom", "scheduler", "lucide-react", "tailwindcss",
                    "motion", "framer-motion", "motion-dom", "motion-utils", "tslib"):
        notices.append(next((ROOT / "node_modules" / package).glob("LICENSE*")))
    licenses = "\n\n".join(f"{path.relative_to(ROOT).as_posix()}\n{path.read_text(encoding='utf-8').strip()}"
                            for path in notices)
    policy = """<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src data:; font-src data:; base-uri 'none'; form-action 'none'">"""
    page = page.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n' + policy, 1)
    if policy not in page:
        raise ValueError("Could not set content security policy")
    page = page.replace("</body>", f'<script type="text/plain" id="licenses">{licenses}</script>\n</body>')
    page = page.replace("__PALETTES__", data)
    yield "docs/favicon.svg", icon.decode("utf-8")
    yield "index.html", page
    yield "docs/index.html", page
    yield "docs/.nojekyll", ""
    names = dict.fromkeys(card["name"] for card in cards)
    gallery = [
        "# Palette gallery", "",
        "[Back to the README](README.md) · [Open the live library](https://zicx.top/palette-library)", "",
        " · ".join(f"[{name}](#{name.lower().replace(' ', '-')})" for name in names), "",
    ]
    previous_name = None
    for card in cards:
        slug = card["id"]
        name = card["name"]
        if name != previous_name:
            gallery += [f"## {name}", ""]
            previous_name = name
        title = card.get("subtitle") or name
        if card.get("subtitle"):
            gallery += [f"### {title}", ""]
        colors = card["colors"] + card.get("extras", [])
        declarations = [f'  --{slug}-{c["key"]}: {css_value(c)};' for c in colors]
        yield f"css/{slug}.css", "\n".join([":root {", *declarations, "}", ""])
        yield f"swatches/{slug}.svg", preview(card["colors"])
        links = [f"[JSON]({card_path(card).relative_to(ROOT).as_posix()})", f"[CSS](css/{slug}.css)", f"[SVG](swatches/{slug}.svg)"]
        if card.get("source"):
            origin = card.get("origin") or "Reference"
            links.append(f'From [{origin}]({card["source"]})')
        elif card.get("origin"):
            links.append(f'From {card["origin"]}')
        gallery += [f"![{title}](swatches/{slug}.svg)", "",
                   card.get("note", ""), "", " · ".join(links), ""]
        gallery += ["<details>", "<summary>Color values and uses</summary>", "", "| Color | Value | Use |", "| --- | --- | --- |"]
        for c in colors:
            gallery.append(f'| {c["name"]} | `{css_value(c)}` | {c.get("role", "")} |')
        gallery += ["", "</details>", ""]
    yield "GALLERY.md", "\n".join(gallery)

    readme = ["# Palette Library", "", "Color palettes I’ve picked up along the way 🎨", ""]
    readme += [
        "[Open the live library](https://zicx.top/palette-library) · "
        "[Palette gallery](GALLERY.md) · "
        "[GitHub Pages mirror](https://cxzhou35.github.io/palette-library/) · "
        "[Collection skill](.agents/skills/collect-palette/SKILL.md)", "",
        "I keep this collection to learn how colors work together and to share what I find.", "",
        "## Collect with Codex", "",
        "Open this repository in Codex and send a public URL, screenshot, or image with a request to collect its palette. "
        "Codex can select [`collect-palette`](.agents/skills/collect-palette/) automatically. "
        "To invoke it explicitly, try the following.", "",
        "> $collect-palette Add the colors from this image to my library.", "",
        "The skill checks the reference, skips exact duplicates and designs a matching SVG illustration for each new palette. "
        "Variants share the illustration and render it in their own colors. "
        "With write access it pushes the changes to `main` and verifies both published sites. "
        "An analysis-only request keeps the repository unchanged.", "",
        "For use outside this checkout, install the [skill folder](.agents/skills/collect-palette/) "
        "under `~/.agents/skills/collect-palette/` and start a new Codex session. "
        "The optional image sampler uses Pillow. Keep private source material out of the public library.", "",
        "## Explore the library", "",
        "Open [Palette Library on GitHub Pages](https://cxzhou35.github.io/palette-library/) "
        "or download [index.html](index.html) and open it in a browser. "
        "Browse the illustrated gallery or search by name, variant or color. Open a card to try its colors. "
        "Choose a swatch under Text or Background, or drag a color onto either control. Click a color in the library to copy it. The offline view also supports search and JSON export. "
        "Saving in the browser downloads a copy. To update GitHub, commit the palette data and generated files.", "",
        "GitHub Pages serves `main` → `/docs`. The page includes the palette values, previews and sources. "
        "Only place material intended for public viewing in the published page.", "",
        "The 拾色 wordmark uses two glyphs from [Zhi Mang Xing](https://github.com/google/fonts/tree/main/ofl/zhimangxing) "
        "under the [SIL Open Font License](src/fonts/OFL.txt). The English interface uses "
        "[Nunito](https://github.com/google/fonts/tree/main/ofl/nunito) under the [SIL Open Font License](src/fonts/nunito-OFL.txt).", "",
        "## Tech stack", "",
        "| Layer | Tools | Purpose |",
        "| --- | --- | --- |",
        "| Interface | React 19 and TypeScript | Browse palettes, import palettes, copy colors and preview color combinations. |",
        "| Styles and icons | Tailwind CSS 4, CSS and Lucide React | Keep the layout responsive and controls accessible by keyboard. |",
        "| Animation | [Motion for React](https://motion.dev/docs/react) (formerly Framer Motion) | Animate the cat collecting colors, palette changes and copy feedback. Respect reduced motion settings. |",
        "| Build | Vite 8 and vite-plugin-singlefile | Bundle scripts, styles and both fonts for offline use. |",
        "| Data | JSON and Python 3 | Validate palettes and generate HTML, CSS variables, SVG swatches, the gallery and this README. |",
        "| Hosting | Vercel and GitHub Pages | Publish the same static files from `docs/` on `main`. |", "",
        "### Development", "",
        "Use Node.js 22.13 or newer and Python 3. Run `npm ci` after cloning.", "",
        "- `npm run dev` starts the Vite development server. The offline download uses the last production build.",
        "- `npm test` checks grouping, imports, luminance and CSS export.",
        "- `npm run build` type-checks the app and regenerates the library with `build.py`.",
        "- `npm run check` checks types and compares generated files with the working tree.",
        "- `npm run preview` serves the built site locally.", "",
        "Edit the components in `src/`, the palettes in `palettes/` and the README and gallery templates in `build.py`. "
        "Commit the generated files with each change. The root `index.html` and `docs/index.html` are identical.", "",
        "### Deployment", "",
        "The standalone Vercel project `palette-library` publishes `docs/` from GitHub. "
        "A project route on the homepage rewrites `/palette-library` and `/palette-library/` on `zicx.top` "
        "to [the Vercel production alias](https://palette-library-eta.vercel.app/). "
        "The homepage and the library deploy independently.", "",
        "## Add a palette manually", "",
        "1. Start with [Nord](palettes/nord/nord.json) or [Catppuccin Latte](palettes/catppuccin/latte.json). "
        "Use the palette’s own name and English descriptions.",
        "2. Store each palette in `palettes/<name>/<name>.json`. For a named variant, set `subtitle` "
        "and use `palettes/<name>/<variant>.json`. Use lowercase ASCII paths with hyphens.",
        "3. Keep each `id` unique and stable for CSS variables and exports. Include attribution in `origin`, "
        "a public URL in `source` and searchable tags for style, lightness and source type.",
        "4. Run `npm run build`, then `npm run check`. Commit the JSON together with the updated `GALLERY.md`, CSS, SVG and HTML files.", "",
    ]
    readme += [
        "## License and attribution", "",
        "The [MIT License](LICENSE) covers all original work in this repository. "
        "You may use, modify, and redistribute it, including commercially, under the terms of that license.", "",
        "Third-party materials retain their own licenses. The [Zhi Mang Xing font](src/fonts/OFL.txt) "
        "is licensed under the SIL Open Font License. The GitHub mark comes from "
        "[Octicons](https://github.com/primer/octicons) and its MIT notice is embedded in the HTML.", "",
        "If you have a concern about attribution or permission to use your work, "
        "please [open an issue](https://github.com/cxzhou35/palette-library/issues) "
        "with a link to the item and the original source so I can review it.", "",
    ]
    yield "README.md", "\n".join(readme)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Verify without writing files")
    args = parser.parse_args()
    files = dict(generate())
    for filename, content in files.items():
        target = ROOT / filename
        if args.check:
            if not target.is_file() or target.read_text(encoding="utf-8") != content:
                raise SystemExit(f"Run python3 build.py to refresh {filename}")
        else:
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_text(content, encoding="utf-8")
    print("Checked" if args.check else "Generated", ", ".join(files))
