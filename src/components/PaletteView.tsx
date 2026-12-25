import { useState, type CSSProperties } from "react";
import { m, useReducedMotion } from "motion/react";
import { ArrowUpRight, Copy, CodeXml, Upload } from "lucide-react";
import {
  value,
  lum,
  number,
  css,
  variantLabel,
  type Palette,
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
  const n = p.colors.length;
  const columns = Math.ceil(n / Math.ceil(n / 8));
  return (
    <m.main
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
                p.origin !== [p.name, p.subtitle].filter(Boolean).join(" ")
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
      <div className="row spread caption">
        <span id="help">{hint || "Click a swatch to copy its value"}</span>
        <span id="ncolors">
          {n} core
          {p.extras.length ? " · " + p.extras.length + " supporting" : ""}
        </span>
      </div>
      <div className="details">
        <Preview palette={p} />
        <section>
          <h2 id="extraTitle">
            {p.extras.length ? "Supporting colors" : "Color details"}
          </h2>
          <div id="extras">
            {(p.extras.length ? p.extras : p.colors).map((c) => (
              <button
                key={c.key}
                className="extra"
                title={"Copy " + value(c)}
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
      </div>
      <details open id="notes" hidden={!p.note}>
        <summary>Usage notes</summary>
        <p id="note">{p.note}</p>
      </details>
    </m.main>
  );
}
