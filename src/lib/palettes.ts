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
  family: string;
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
  const legacy =
    (p.id === "spatialpaw" && p.name === "SpatialPaw" && !p.family) ||
    (p.id === "ice-blue" && p.origin === "SpatialPaw" && p.family !== "Blue");
  const canonical = (t: string) =>
    t
      .toLowerCase()
      .replace(/[-\s]+/g, " ")
      .replace(/\b[a-z]/g, (x) => x.toUpperCase());
  const family = legacy ? "Blue" : canonical(txt(p.family)) || "Unsorted";
  const name = legacy ? "Ice Blue" : p.name.trim();
  const origin = legacy ? "SpatialPaw" : txt(p.origin);
  return {
    id: legacy ? "ice-blue" : slug.test(txt(p.id)) ? txt(p.id) : "palette",
    family,
    name,
    origin,
    subtitle: legacy ? "" : txt(p.subtitle),
    source,
    tags: Array.isArray(p.tags) ? p.tags.map(txt).filter(Boolean) : [],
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
export function merge(library: Palette[], raw: unknown[]) {
  const batch = raw.map(normalize);
  if (!batch.length) throw Error("No palettes found in this file.");
  const next = library.slice();
  let last: Palette | undefined;
  for (const p of batch) {
    const same = next.find(
      (x) =>
        x.family === p.family && x.name.toLowerCase() === p.name.toLowerCase(),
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

export function groupThemes(library: Palette[]) {
  const groups = new Map<string, Map<string, Palette[]>>();
  for (const p of library) {
    const family = groups.get(p.family) ?? new Map<string, Palette[]>();
    const variants = family.get(p.name) ?? [];
    variants.push(p);
    family.set(p.name, variants);
    groups.set(p.family, family);
  }
  return groups;
}
export function matches(p: Palette, query: string) {
  return [
    p.family,
    p.name,
    p.origin,
    p.source,
    p.subtitle,
    p.id,
    ...p.tags,
    ...p.colors.concat(p.extras).flatMap((c) => [c.name, c.role, c.value]),
  ]
    .join(" ")
    .toLowerCase()
    .includes(query.trim().toLowerCase());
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
export function ratio(a: Color, b: Color) {
  const x = lum(a),
    y = lum(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}
