import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  normalize,
  previewColors,
  logoColors,
  merge,
  matches,
  lum,
  css,
  groupPalettes,
} from "../src/lib/palettes.ts";

const card = normalize(
  JSON.parse(readFileSync("palettes/spatialpaw/spatialpaw.json", "utf8")),
);
test("a palette name groups variants, preserving source and ignoring exact duplicates", () => {
  const { next, last } = merge(
    [card],
    [
      { ...card, id: "duplicate" },
      {
        ...card,
        name: "spatialpaw",
        subtitle: "Dawn",
        origin: "Another source",
      },
    ],
  );
  assert.equal(next.length, 2);
  assert.equal(last.id, "ice-blue-2");
  assert.deepEqual(groupPalettes(next).get("SpatialPaw"), next);
  assert.ok(matches(last, "Another SOURCE"));
  assert.ok(matches(last, "dawn"));
  assert.ok(matches(card, card.extras[0].value));
});
test("a malformed batch leaves the library untouched", () => {
  const existing = [card];
  const good = { name: "New", colors: ["#FFFFFF"] };
  for (const bad of [
    { colors: ["blue"] },
    { source: "javascript:alert(1)" },
    { extras: [{ value: "#000000", alpha: 2 }] },
    { extras: [{ key: "color-1", value: "#111111" }] },
  ]) {
    assert.throws(() => merge(existing, [good, { ...good, ...bad }]));
    assert.deepEqual(existing, [card]);
  }
});
test("older SpatialPaw exports keep their name and CSS identifier", () => {
  const old = normalize({
    id: "spatialpaw",
    name: "SpatialPaw",
    colors: ["#000000"],
  });
  assert.equal(old.id, "ice-blue");
  assert.equal(old.name, "SpatialPaw");
  assert.ok(!("family" in old));
});
test("old family exports merge into named palettes without duplicating variants", () => {
  const latte = normalize(
    JSON.parse(readFileSync("palettes/catppuccin/latte.json", "utf8")),
  );
  const old = {
    ...latte,
    name: "Soft Pastels",
    family: "Multicolor",
    subtitle: "",
    tags: ["Light", "Latte", "Pastel"],
  };
  assert.deepEqual(merge([latte], [old]).next, [latte]);
  const other = normalize({
    name: "Orchid",
    family: "Purple",
    colors: ["#aa00ff"],
  });
  assert.ok(matches(other, "purple"));
  assert.equal(groupPalettes([latte, other]).size, 2);
});
test("luminance distinguishes black and white and CSS includes transparent supporting colors", () => {
  const palette = normalize({
    name: "Ink",
    colors: ["#000000", "#ffffff"],
    extras: [{ key: "veil", value: "#abcdef", alpha: 0.5 }],
  });
  const [black, white] = palette.colors;
  assert.equal(lum(black), 0);
  assert.equal(lum(white), 1);
  assert.ok(css(palette).includes("--ink-veil: rgba(171, 205, 239, 0.5);"));
});

test("the pin blends the three feathers equally, including for single-color imports", () => {
  const palette = normalize({
    name: "Sample",
    colors: [
      { key: "accent", value: "#224488" },
      { key: "strong", value: "#EEEEDD" },
      { key: "display", value: "#88CCAA" },
      { key: "selected", value: "#101020" },
    ],
  });
  assert.deepEqual(logoColors(palette), {
    "--back": "#EEEEDD",
    "--middle": "#224488",
    "--front": "#88CCAA",
    "--pin": "#88AAB0",
  });
  const single = normalize({ name: "Ink", colors: ["#121234"] });
  assert.ok(Object.values(logoColors(single)).every((c) => c === "#121234"));
});

test("gallery search accepts unaccented names and uses the preview color pair", () => {
  const rose = normalize(
    JSON.parse(readFileSync("palettes/rose-pine/dawn.json", "utf8")),
  );
  assert.ok(matches(rose, "rose pine"));
  assert.ok(matches(rose, "ROSÉ PINE"));
  const { fg, bg } = previewColors(rose);
  assert.equal(fg.key, "strong");
  assert.equal(bg.key, "selected");
  const plain = previewColors(
    normalize({ name: "Plain", colors: ["#FFFFFF"] }),
  );
  assert.equal(plain.bg.value, "#FFFFFF");
  assert.equal(plain.fg.value, "#000000");
});
