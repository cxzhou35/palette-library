import { useState } from "react";
import { ArrowLeftRight } from "lucide-react";
import { lum, ratio, type Palette } from "../lib/palettes";
import { Peaks } from "./Peaks";

export function Preview({ palette }: { palette: Palette }) {
  const solid = palette.colors
    .concat(palette.extras)
    .filter((c) => c.alpha == null);
  if (!solid.some((c) => c.value === "#FFFFFF"))
    solid.push({ name: "White", key: "white", value: "#FFFFFF", role: "" });
  if (solid.length < 2)
    solid.push({ name: "Black", key: "black", value: "#000000", role: "" });
  function pick(key: string, dir: number) {
    const index = solid.findIndex((c) => c.key === key);
    return index >= 0
      ? index
      : solid.reduce(
          (best, c, j) => (dir * lum(c) > dir * lum(solid[best]) ? j : best),
          0,
        );
  }
  const [fg, setFg] = useState(() => pick("strong", -1));
  const [bg, setBg] = useState(() => pick("selected", 1));
  const contrast = ratio(solid[fg], solid[bg]);
  const options = solid.map((c, i) => (
    <option key={i} value={i}>
      {c.name} {c.value}
    </option>
  ));
  return (
    <section>
      <h2>Preview</h2>
      <div
        className="example"
        id="demo"
        style={{ backgroundColor: solid[bg].value, color: solid[fg].value }}
      >
        <strong>First Snow</strong>
        <p>The peaks fade into the mist.</p>
        <Peaks />
      </div>
      <div className="selectors">
        <label>
          Text
          <select id="fg" value={fg} onChange={(e) => setFg(+e.target.value)}>
            {options}
          </select>
        </label>
        <button
          id="swap"
          aria-label="Swap text and background colors"
          onClick={() => {
            setFg(bg);
            setBg(fg);
          }}
        >
          <ArrowLeftRight className="ic" />
        </button>
        <label>
          Background
          <select id="bg" value={bg} onChange={(e) => setBg(+e.target.value)}>
            {options}
          </select>
        </label>
      </div>
      <div id="ratio" className="pair" aria-live="polite">
        Contrast {contrast.toFixed(2)}:1 ·{" "}
        {contrast >= 4.5
          ? "Passes WCAG AA for body text"
          : contrast >= 3
            ? "AA for large text only"
            : "Low contrast. Try another pair."}
      </div>
    </section>
  );
}
