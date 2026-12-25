import { Search } from "lucide-react";
import { matches, value, number, type Palette } from "../lib/palettes";

interface Props {
  groups: Map<string, Map<string, Palette[]>>;
  current: Palette;
  select: (p: Palette) => void;
  query: string;
  search: (text: string) => void;
}
export function Sidebar({ groups, current, select, query, search }: Props) {
  const count = [...groups.values()].reduce(
    (sum, themes) => sum + themes.size,
    0,
  );
  const sections = [...groups].flatMap(([family, themes]) => {
    const entries = [...themes].flatMap(([name, variants]) => {
      const results = variants.filter((p) => matches(p, query));
      if (!results.length) return [];
      const p = results.includes(current) ? current : results[0];
      return (
        <button
          className="entry"
          key={name}
          aria-current={p === current}
          onClick={() => select(p)}
        >
          <div className="strip flex overflow-hidden">
            {p.colors.map((c) => (
              <span
                className="flex-1"
                key={c.key}
                style={{ background: value(c) }}
              />
            ))}
          </div>
          <b>{name}</b>
          <small>
            {variants.length > 1
              ? variants.length + " variants"
              : p.colors.length +
                (p.colors.length === 1 ? " color" : " colors")}
          </small>
        </button>
      );
    });
    return entries.length ? (
      <div key={family} className="themes">
        <h3 className="family row spread">
          {family}
          <small>{number(entries.length)}</small>
        </h3>
        {entries}
      </div>
    ) : (
      []
    );
  });
  return (
    <aside>
      <div className="row spread">
        <h2>Themes</h2>
        <span id="count" className="muted">
          {number(count)}
        </span>
      </div>
      <label className="search">
        <Search className="ic" />
        <input
          type="search"
          placeholder="Search palettes"
          aria-label="Search palettes"
          id="query"
          value={query}
          onChange={(e) => search(e.target.value)}
        />
      </label>
      <nav id="list" aria-label="Palette index">
        {sections.length ? (
          sections
        ) : (
          <div className="empty">No palettes found</div>
        )}
      </nav>
    </aside>
  );
}
