export interface Color {
  key: string;
  name: string;
  value: string;
  role: string;
  alpha?: number;
}
export interface Palette {
  id: string;
  name: string;
  origin: string;
  subtitle: string;
  source: string;
  tags: string[];
  note: string;
  colors: Color[];
  extras: Color[];
}
const hex = /^#[0-9a-f]{6}$/i,
  slug = /^[a-z][a-z0-9-]{0,60}$/;
// Earlier exports kept the palette name in the attribution field.
const legacyNames = new Map([
  ["Ice Blue", "SpatialPaw"],
  ["Polar Blue", "Nord"],
  ["Soft Pastels", "Catppuccin"],
  ["Woodland Green", "Everforest"],
]);
function record(value: unknown): Record<string, unknown> {
  return typeof value === "object" && value !== null
    ? (value as Record<string, unknown>)
    : {};
}
export function normalize(raw: unknown): Palette {
  const p = record(raw);
  if (
    !p ||
    typeof p.name !== "string" ||
    !p.name.trim() ||
    !Array.isArray(p.colors) ||
    p.colors.length < 1 ||
    p.colors.length > 100
  )
    throw Error("Each palette needs a name and 1 to 100 colors.");
  const txt = (x: unknown) => (typeof x === "string" ? x.trim() : "");
  const keys = new Set();
  function color(raw: unknown): Color {
    const c =
      typeof raw === "string"
        ? ({ value: raw } as Record<string, unknown>)
        : record(raw);
    if (!c || !hex.test(txt(c.value)))
      throw Error("Enter a six-digit hex value such as #3F6FA6.");
    const key = txt(c.key) || "color-" + (keys.size + 1);
    if (!slug.test(key) || keys.has(key))
      throw Error(
        "Use a unique color key starting with a lowercase letter. Only lowercase letters, digits and hyphens are allowed.",
      );
    keys.add(key);
    const a = c.alpha ?? 1;
    if (typeof a !== "number" || !Number.isFinite(a) || a < 0 || a > 1)
      throw Error("Opacity must be between 0 and 1.");
    return {
      key,
      name: txt(c.name) || "Color " + keys.size,
      value: txt(c.value).toUpperCase(),
      role: txt(c.role),
      ...(a === 1 ? {} : { alpha: a }),
    };
  }
  let source = txt(p.source);
  if (source && !/^https?:\/\//i.test(source))
    throw Error("The source URL must start with https:// or http://.");
  if (source) source = new URL(source).href;
  if (p.extras && (!Array.isArray(p.extras) || p.extras.length > 100))
    throw Error("Check the supporting colors.");
  let name = p.name.trim();
  let subtitle = txt(p.subtitle);
  let origin = txt(p.origin);
  let tags = Array.isArray(p.tags) ? p.tags.map(txt).filter(Boolean) : [];
  const oldName = legacyNames.get(name);
  if (
    oldName &&
    (p.family || p.id === "ice-blue") &&
    (origin === oldName || origin.startsWith(oldName + " "))
  ) {
    name = oldName;
    subtitle ||= origin.slice(name.length).trim();
    tags = tags.filter(
      (tag) =>
        ["Dark", "Light"].includes(tag) || !subtitle.split(" ").includes(tag),
    );
    const kind = name === "SpatialPaw" ? "Website" : "Editor Theme";
    if (!tags.includes(kind)) tags.push(kind);
  } else if (txt(p.family) && !tags.includes(txt(p.family))) {
    tags.push(txt(p.family));
  }
  const legacy = p.id === "spatialpaw" && name === "SpatialPaw" && !p.family;
  if (legacy) origin ||= name;
  const fallback = [name, subtitle]
    .filter(Boolean)
    .join("-")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 61);
  const id = txt(p.id) || fallback;
  return {
    id: legacy ? "ice-blue" : slug.test(id) ? id : "palette",
    name,
    origin,
    subtitle,
    source,
    tags,
    note: txt(p.note),
    colors: p.colors.map(color),
    extras: Array.isArray(p.extras) ? p.extras.map(color) : [],
  };
}
export const number = (n: number) => String(n).padStart(2, "0");
function rgb(c: Color) {
  return c.value
    .slice(1)
    .match(/../g)!
    .map((n) => parseInt(n, 16));
}
export function value(c: Color) {
  return c.alpha == null
    ? c.value
    : "rgba(" + rgb(c).join(", ") + ", " + c.alpha + ")";
}
export function lum(c: Color) {
  const [r, g, b] = rgb(c)
    .map((n) => (n * (c.alpha ?? 1) + 255 * (1 - (c.alpha ?? 1))) / 255)
    .map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

const white = { name: "White", key: "white", value: "#FFFFFF", role: "" };
const black = { name: "Black", key: "black", value: "#000000", role: "" };
export function previewColors(palette: Palette) {
  const colors = palette.colors.concat(palette.extras);
  if (!colors.some((c) => value(c) === white.value)) colors.push(white);
  const solid = colors.filter((c) => c.alpha == null);
  if (solid.length < 2) {
    colors.push(black);
    solid.push(black);
  }
  function pick(key: string, dir: number) {
    return (
      solid.find((c) => c.key === key) ??
      solid.reduce((best, c) => (dir * lum(c) > dir * lum(best) ? c : best))
    );
  }
  return { colors, fg: pick("strong", -1), bg: pick("selected", 1) };
}

const featherKeys = new Map([
  ["Catppuccin", ["accent", "display", "pink"]],
  ["Everforest", ["bg5", "display", "accent"]],
  ["Nord", ["nord10", "display", "accent"]],
  ["Tokyo Night", ["bg-visual", "display", "cyan"]],
]);

export function logoColors(p: Palette) {
  const colors = p.colors.concat(p.extras);
  const keys = featherKeys.get(p.name) ?? ["strong", "accent", "display"];
  const wings = keys.map(
    (key, i) => colors.find((c) => c.key === key) ?? colors[i % colors.length],
  );
  const [back, middle, front] = wings.map(rgb);
  const pin = back.map((channel, i) =>
    Math.round((channel + middle[i] + front[i]) / 3)
      .toString(16)
      .padStart(2, "0"),
  );
  return {
    "--back": wings[0].value,
    "--middle": wings[1].value,
    "--front": wings[2].value,
    "--pin": "#" + pin.join("").toUpperCase(),
  };
}

export function merge(library: Palette[], raw: unknown[]) {
  const batch = raw.map(normalize);
  if (!batch.length) throw Error("No palettes found in this file.");
  const next = library.slice();
  let last: Palette | undefined;
  for (const p of batch) {
    const same = next.find(
      (x) => x.name.toLowerCase() === p.name.toLowerCase(),
    );
    if (same) p.name = same.name;
    if (
      next.some(
        (x) =>
          JSON.stringify({ ...x, id: "" }) === JSON.stringify({ ...p, id: "" }),
      )
    )
      continue;
    let k = 2,
      base = p.id.slice(0, 53);
    while (next.some((x) => x.id === p.id)) p.id = base + "-" + k++;

    next.push(p);
    last = p;
  }
  return { next, last };
}

export function groupPalettes(library: Palette[]) {
  const groups = new Map<string, Palette[]>();
  for (const p of library) {
    const variants = groups.get(p.name) ?? [];
    variants.push(p);
    groups.set(p.name, variants);
  }
  return groups;
}
export function variantLabel(p: Palette, index: number) {
  return (
    p.subtitle ||
    (p.origin !== p.name && p.origin) ||
    `Variant ${number(index + 1)}`
  );
}
function searchText(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}
export function matches(p: Palette, query: string) {
  if (!query.trim()) return true;
  return searchText(
    [
      p.name,
      p.origin,
      p.source,
      p.subtitle,
      p.id,
      ...p.tags,
      ...p.colors.concat(p.extras).flatMap((c) => [c.name, c.role, c.value]),
    ].join(" "),
  ).includes(searchText(query.trim()));
}
export function css(p: Palette) {
  return (
    ":root {\n" +
    p.colors
      .concat(p.extras)
      .map((c) => "  --" + p.id + "-" + c.key + ": " + value(c) + ";")
      .join("\n") +
    "\n}"
  );
}
