"""Build the offline palette library and GitHub preview with Python 3."""
import argparse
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
    if not re.fullmatch(r"[A-Za-z0-9]+(?:[ -][A-Za-z0-9]+)*", label):
        raise ValueError(f"Use English family and theme names: {label!r}")
    return label.lower().replace(" ", "-")


def load_card(path, card=None):
    if card is None:
        card = json.loads(path.read_text(encoding="utf-8"))
    if card["id"] != path.stem or not ID.fullmatch(card["id"]):
        raise ValueError(f"{path}: id must match the filename")
    if path.parent != ROOT / "palettes" / folder_name(card["family"]) / folder_name(card["name"]):
        raise ValueError(f"{path}: folder names must match family and theme")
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
    template = (ROOT / "src/template.html").read_text(encoding="utf-8")
    if template.count("__PALETTES__") != 1:
        raise ValueError("Template is missing its unique data placeholder")
    data = json.dumps(cards, ensure_ascii=False).replace("<", r"\u003c")
    icon = (ROOT / "src/favicon.svg").read_bytes()
    page = template.replace("__FAVICON__", b64encode(icon).decode("ascii"))
    fonts = ROOT / "src/fonts"
    font = b64encode((fonts / "lxgw-wenkai-medium.woff").read_bytes()).decode("ascii")
    license_text = (fonts / "OFL.txt").read_text(encoding="utf-8")
    page = page.replace("__WORDMARK_FONT__", font).replace("__FONT_LICENSE__", license_text)
    project_license = (ROOT / "LICENSE").read_text(encoding="utf-8").strip()
    page = page.replace("__PROJECT_LICENSE__", project_license)
    page = page.replace("__PALETTES__", data)
    yield "docs/favicon.svg", icon.decode("utf-8")
    yield "index.html", page
    yield "docs/index.html", page
    yield "docs/.nojekyll", ""
    readme = ["# Palette Library", "", "Color palettes I’ve picked up along the way 🎨", ""]
    readme += [
        "[Open the live library](https://cxzhou35.github.io/palette-library/) · "
        "[Collection skill](.agents/skills/collect-palette/SKILL.md)", "",
        "I keep this collection to learn how colors work together and to share what I find.", "",
        "## Collect with Codex", "",
        "Open this repository in Codex and send a public URL, screenshot, or image with a request to collect its palette. "
        "Codex can select [`collect-palette`](.agents/skills/collect-palette/) automatically. "
        "To invoke it explicitly, try the following.", "",
        "> $collect-palette Add the colors from this image to my library.", "",
        "The skill checks the reference, groups colors by family and theme, skips exact duplicates, and builds the site. "
        "With write access it pushes the changes to `main` and checks the live Pages site. "
        "An analysis-only request keeps the repository unchanged.", "",
        "For use outside this checkout, install the [skill folder](.agents/skills/collect-palette/) "
        "under `~/.agents/skills/collect-palette/` and start a new Codex session. "
        "The optional image sampler uses Pillow. Keep private source material out of the public library.", "",
    ]
    previous_family = previous_theme = None
    for card in cards:
        slug = card["id"]
        family, name = card["family"], card["name"]
        folder = f"palettes/{folder_name(family)}/{folder_name(name)}"
        if family != previous_family:
            readme += [f"## {family}", ""]
            previous_family, previous_theme = family, None
        if name != previous_theme:
            readme += [f"### {name}", ""]
            previous_theme = name
        colors = card["colors"] + card.get("extras", [])
        declarations = [f'  --{slug}-{c["key"]}: {css_value(c)};' for c in colors]
        yield f"css/{slug}.css", "\n".join([":root {", *declarations, "}", ""])
        yield f"swatches/{slug}.svg", preview(card["colors"])
        links = [f"[JSON]({folder}/{slug}.json)", f"[CSS](css/{slug}.css)", f"[SVG](swatches/{slug}.svg)"]
        if card.get("source"):
            origin = card.get("origin") or "Reference"
            links.append(f'From [{origin}]({card["source"]})')
        elif card.get("origin"):
            links.append(f'From {card["origin"]}')
        readme += [f"![{name}](swatches/{slug}.svg)", "",
                   card.get("note", ""), "", " · ".join(links), ""]
        readme += ["<details>", "<summary>Color values and uses</summary>", "", "| Color | Value | Use |", "| --- | --- | --- |"]
        for c in colors:
            readme.append(f'| {c["name"]} | `{css_value(c)}` | {c.get("role", "")} |')
        readme += ["", "</details>", ""]
    readme += [
        "## Explore the library", "",
        "Open [Palette Library on GitHub Pages](https://cxzhou35.github.io/palette-library/) "
        "or download [index.html](index.html) and open it in a browser. "
        "The offline view supports search, color copying, contrast checks, and JSON export. "
        "Saving in the browser downloads a copy. To update GitHub, commit the palette data and generated files.", "",
        "GitHub Pages serves `main` → `/docs`. The page includes the palette values, usage notes, and sources. "
        "Only place material intended for public viewing in the published page.", "",
        "The 拾色 wordmark uses two glyphs from [LXGW WenKai Medium 1.530](https://github.com/lxgw/LxgwWenKai/releases/tag/v1.530) "
        "under the [SIL Open Font License](src/fonts/OFL.txt).", "",
        "## Add a palette manually", "",
        "1. Use [Ice Blue](palettes/blue/ice-blue/ice-blue.json) as a template. Write labels, tags, and usage notes in English.",
        "2. Store the file under `palettes/<family>/<theme>/<id>.json`. Use lowercase names with hyphens for paths. "
        "Choose a unique ID and match the filename to it.",
        "3. Keep variants together under the same family and theme. Record the project in `origin` and its URL in `source`.",
        "4. Run `python3 build.py`, then `python3 build.py --check`. Commit the JSON together with the updated README, CSS, SVG, and HTML.", "",
    ]
    readme += [
        "## License and attribution", "",
        "The [MIT License](LICENSE) covers all original work in this repository. "
        "You may use, modify, and redistribute it, including commercially, under the terms of that license.", "",
        "Third-party materials retain their own licenses. The [LXGW WenKai font](src/fonts/OFL.txt) "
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
