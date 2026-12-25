import { useState, type CSSProperties, type DragEvent } from "react";
import { m, useReducedMotion } from "motion/react";
import { ArrowUpRight, Copy, CodeXml, Upload } from "lucide-react";
import {
  value,
  lum,
  number,
  css,
  variantLabel,
  type Palette,
  type Color,
} from "../lib/palettes";
import { download } from "../lib/files";
import { Preview } from "./Preview";

interface Props {
  palette: Palette;
  variants: Palette[];
  select: (p: Palette) => void;
  copy: (s: string) => void;
}
export function PaletteView({ palette: p, variants, select, copy }: Props) {
  const reduced = useReducedMotion();
  const [hint, setHint] = useState("");
  const [dragging, setDragging] = useState<Color | null>(null);
  function startDrag(e: DragEvent, color: Color) {
    e.dataTransfer.setData("text/plain", value(color));
    e.dataTransfer.effectAllowed = "copy";
    setDragging(color);
  }
  const n = p.colors.length;
  const columns = Math.ceil(n / Math.ceil(n / 8));
  return (
    <m.main
      onDragEndCapture={() => setDragging(null)}
      initial={reduced ? false : { opacity: 0, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
    >
      <div className="row spread top">
        <div>
          <h1 id="title">
            {p.name}
            {p.subtitle && <span>{p.subtitle}</span>}
          </h1>
          <div className="row meta" id="meta">
            {!!p.tags.length && <span>{p.tags.join(" · ")}</span>}
            {variants.length > 1 && (
              <select
                className="versions"
                aria-label="Palette variants"
                value={p.id}
                onChange={(e) => select(variants[e.target.selectedIndex])}
              >
                {variants.map((v, i) => (
                  <option key={v.id} value={v.id}>
                    {variantLabel(v, i)}
                  </option>
                ))}
              </select>
            )}
            {p.source ? (
              <a href={p.source} rel="noopener noreferrer" target="_blank">
                {p.origin &&
                p.origin !== p.name &&
                p.origin !== p.name + " " + p.subtitle
                  ? "From " + p.origin
                  : "Source"}
                <ArrowUpRight className="ic" />
              </a>
            ) : (
              p.origin && <span>From {p.origin}</span>
            )}
          </div>
        </div>
        <div className="tools">
          <button className="btn" id="css" onClick={() => copy(css(p))}>
            <CodeXml className="ic" />
            Copy CSS
          </button>
          <button
            className="btn"
            id="export"
            onClick={() =>
              download(
                p.id + ".json",
                JSON.stringify(p, null, 2),
                "application/json",
              )
            }
          >
            <Upload className="ic" />
            Export JSON
          </button>
        </div>
      </div>
      <Preview palette={p} dragging={dragging} />
      <section className="colors">
        <div className="row spread">
          <h2>
            Core colors <small>{number(n)}</small>
          </h2>
          <span id="help">
            {hint || "Click to copy · Drag to Text or Background"}
          </span>
        </div>
        <div
          id="swatches"
          className="swatches"
          style={{ "--num": columns } as CSSProperties}
        >
          {p.colors.map((c, i) => {
            const title = c.role || c.name;
            const show = () => setHint(title + " · Click to copy");
            const reset = () => setHint("");
            return (
              <m.button
                key={c.key}
                className="swatch"
                title={title}
                style={{
                  background: value(c),
                  color: lum(c) > 0.185 ? "#101b27" : "#fff",
                }}
                whileTap={reduced ? undefined : { scale: 0.97 }}
                transition={{ duration: 0.12 }}
                draggable
                onDragStartCapture={(e) => startDrag(e, c)}
                onClick={() => copy(value(c))}
                onMouseEnter={show}
                onFocus={show}
                onBlur={reset}
                onMouseLeave={reset}
              >
                <span className="mono">{number(i + 1)}</span>
                <Copy className="ic" />
                <b>{c.name}</b>
                <code>
                  {c.value}
                  {c.alpha != null && " · " + Math.round(c.alpha * 100) + "%"}
                </code>
              </m.button>
            );
          })}
        </div>
      </section>
      {p.extras.length > 0 && (
        <section className="colors">
          <h2 id="extraTitle">
            Supporting colors <small>{number(p.extras.length)}</small>
          </h2>
          <div id="extras">
            {p.extras.map((c) => (
              <button
                key={c.key}
                className="extra"
                title={"Copy " + value(c)}
                draggable
                onDragStartCapture={(e) => startDrag(e, c)}
                onClick={() => copy(value(c))}
              >
                <i style={{ background: value(c) }} />
                <span>
                  {c.name}
                  {c.role && <small>{c.role}</small>}
                </span>
                <code>
                  {c.value}
                  {c.alpha != null && " / " + Math.round(c.alpha * 100) + "%"}
                </code>
              </button>
            ))}
          </div>
        </section>
      )}
    </m.main>
  );
}
