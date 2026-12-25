import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  normalize,
  merge,
  matches,
  ratio,
  css,
  groupThemes,
} from "../src/lib/palettes.ts";

const card = normalize(
  JSON.parse(readFileSync("palettes/blue/ice-blue/ice-blue.json", "utf8")),
);
test("a family groups variants, preserving source and ignoring exact duplicates", () => {
  const { next, last } = merge(
    [card],
    [
      { ...card, id: "duplicate" },
      { ...card, name: "ice blue", origin: "Another source" },
    ],
  );
  assert.equal(next.length, 2);
  assert.equal(last.id, "ice-blue-2");
  assert.deepEqual(groupThemes(next).get("Blue").get("Ice Blue"), next);
  assert.ok(matches(last, "Another SOURCE"));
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
test("older SpatialPaw exports map back to Blue / Ice Blue", () => {
  const old = normalize({
    id: "spatialpaw",
    name: "SpatialPaw",
    colors: ["#000000"],
  });
  assert.equal(old.id, "ice-blue");
  assert.equal(old.family, "Blue");
  assert.equal(old.name, "Ice Blue");
});
test("contrast is symmetric and CSS includes transparent supporting colors", () => {
  const palette = normalize({
    name: "Ink",
    colors: ["#000000", "#ffffff"],
    extras: [{ key: "veil", value: "#abcdef", alpha: 0.5 }],
  });
  const [black, white] = palette.colors;
  assert.equal(ratio(black, white), 21);
  assert.equal(ratio(white, black), 21);
  assert.equal(ratio(black, black), 1);
  assert.ok(css(palette).includes("--palette-veil: rgba(171, 205, 239, 0.5);"));
});
