import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeftRight, Check, ChevronDown, RotateCcw } from "lucide-react";
import { lum, value, type Palette, type Color } from "../lib/palettes";
import { Pattern } from "./Pattern";

const white = { name: "White", key: "white", value: "#FFFFFF", role: "" };
const black = { name: "Black", key: "black", value: "#000000", role: "" };
const labels = { fg: "Text", bg: "Background" };
type Target = keyof typeof labels;

export function Preview({
  palette,
  dragging,
  children,
}: {
  children: ReactNode;
  palette: Palette;
  dragging: Color | null;
}) {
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
  function defaults() {
    return { fg: pick("strong", -1), bg: pick("selected", 1) };
  }
  const [{ fg, bg }, setPair] = useState(defaults);
  const [open, setOpen] = useState<Target | null>(null);
  const [over, setOver] = useState<Target | null>(null);
  const preview = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    preview.current?.scrollIntoView({ block: "nearest" });
    function dismiss(e: Event) {
      if (!(e.target instanceof Element)) return;
      if (e.type === "focusin" && !e.target.matches(":focus-visible")) return;
      if (!e.target.closest(".selectors, .color-panel")) setOpen(null);
    }
    document.addEventListener("click", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("click", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [open]);

  function close() {
    if (open) document.getElementById(open)?.focus({ preventScroll: true });
    setOpen(null);
  }
  function choose(target: Target, color: Color) {
    setPair({ fg, bg, [target]: color });
    close();
    document.getElementById("demo")?.scrollIntoView({ block: "nearest" });
  }
  function field(id: Target, color: Color) {
    const label = labels[id];
    return (
      <button
        id={id}
        className={"color-field" + (dragging && over === id ? " over" : "")}
        aria-expanded={open === id}
        aria-label={label + " color, " + color.name + ", " + value(color)}
        title={color.name + " · " + value(color)}
        onClick={() => setOpen(open === id ? null : id)}
        onDragOver={(e) => {
          if (!dragging) return;
          e.preventDefault();
          e.dataTransfer.dropEffect = "copy";
          setOver(id);
        }}
        onDragLeave={() => setOver(null)}
        onDrop={(e) => {
          if (!dragging) return;
          e.preventDefault();
          setOver(null);
          choose(id, dragging);
        }}
      >
        <i style={{ background: value(color) }} />
        {label}
        <ChevronDown className="ic" />
      </button>
    );
  }
  return (
    <section
      ref={preview}
      className="preview"
      aria-label="Palette preview"
      onKeyDown={(e) => {
        if (e.key === "Escape") close();
      }}
    >
      <div className="row preview-head">
        {children}
        <div className={dragging ? "selectors dragging" : "selectors"}>
          {field("fg", fg)}
          <button
            id="swap"
            title="Swap colors"
            aria-label="Swap text and background colors"
            onClick={() => {
              setOpen(null);
              setPair({ fg: bg, bg: fg });
            }}
          >
            <ArrowLeftRight className="ic" />
          </button>
          {field("bg", bg)}
          <button
            id="reset"
            title="Reset colors"
            aria-label="Reset text and background colors"
            onClick={() => {
              setOpen(null);
              setPair(defaults());
            }}
          >
            <RotateCcw className="ic" />
          </button>
        </div>
      </div>
      {open && (
        <div
          key={open}
          className="color-panel"
          role="group"
          aria-label={labels[open] + " colors"}
        >
          {colors.map((c, i) => {
            const selected = c === (open === "fg" ? fg : bg);
            const label = c.name + " · " + value(c);
            return (
              <button
                key={i}
                title={label}
                aria-label={label}
                aria-pressed={selected}
                autoFocus={selected}
                style={{
                  background: value(c),
                  color: lum(c) > 0.185 ? "#101b27" : "#fff",
                }}
                onClick={() => choose(open, c)}
              >
                {selected && <Check className="ic" />}
              </button>
            );
          })}
        </div>
      )}
      <div
        className="example"
        id="demo"
        style={{ backgroundColor: value(bg), color: value(fg) }}
      >
        <Pattern palette={palette} background={value(bg)} />
      </div>
    </section>
  );
}
