"""Validate a palette draft and reserve its path. Preview unless --write is set."""
import argparse
import json
import runpy
from pathlib import Path
from urllib.parse import urlsplit


def signature(card):
    colors = card["colors"] + card.get("extras", [])
    return frozenset((c["value"].upper(), c.get("alpha", 1)) for c in colors)


def record(draft, write):
    root = Path.cwd()
    if not (root / "palettes/blue/ice-blue/ice-blue.json").is_file():
        raise ValueError("Run from the Palette Library repository root.")
    builder = runpy.run_path(str(root / "build.py"))
    slug = builder["folder_name"]
    validate = builder["load_card"]
    cards = {path: validate(path) for path in (root / "palettes").rglob("*.json")}
    card = json.loads(draft.read_text(encoding="utf-8"))
    allowed = {"id", "name", "family", "origin", "source", "tags", "note", "colors", "extras"}
    if set(card) - allowed:
        raise ValueError("Remove unrecognized metadata before publishing.")
    if card.get("source"):
        url = urlsplit(card["source"])
        if url.username is not None or url.query or url.fragment:
            raise ValueError("Use a public URL without credentials, query or fragment.")
    for color in card["colors"] + card.get("extras", []):
        if set(color) - {"key", "name", "value", "role", "alpha"}:
            raise ValueError("Only include swatch fields in each color.")
        if not color["name"].strip() or not color["role"].strip():
            raise ValueError("Describe each swatch and its role.")
        color["value"] = color["value"].upper()

    family, theme = slug(card["family"]), slug(card["name"])
    for old in cards.values():
        if slug(old["family"]) == family:
            card["family"] = old["family"]
            if slug(old["name"]) == theme:
                card["name"] = old["name"]
    ids = {c["id"] for c in cards.values()}
    if "id" not in card:
        ident = theme
        index = 1
        while ident in ids:
            index += 1
            ident = f"{theme}-{index}"
        card["id"] = ident
    key = card["id"]
    if not builder["ID"].fullmatch(key):
        raise ValueError("Invalid palette ID.")
    path = root / "palettes" / family / theme / f"{key}.json"
    validate(path, card)
    for existing, old in cards.items():
        if signature(old) == signature(card):
            print("Already collected:", existing.relative_to(root))
            return
    if key in ids or path.exists():
        raise ValueError("ID already in use. Omit id to generate a new variant.")
    if write:
        path.parent.mkdir(parents=True, exist_ok=True)
        with path.open("x", encoding="utf-8") as out:
            json.dump(card, out, ensure_ascii=False, indent=2)
            out.write("\n")
    print("Added:" if write else "Preview:", path.relative_to(root))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("draft", type=Path)
    parser.add_argument("--write", action="store_true")
    args = parser.parse_args()
    try:
        record(args.draft, args.write)
    except (ValueError, TypeError, KeyError, AttributeError, OSError) as error:
        parser.error(str(error))
