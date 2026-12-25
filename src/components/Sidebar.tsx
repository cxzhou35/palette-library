import { useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import {
  matches,
  value,
  number,
  variantLabel,
  type Palette,
} from "../lib/palettes";

interface Props {
  groups: Map<string, Palette[]>;
  current: Palette;
  select: (p: Palette) => void;
  query: string;
  search: (text: string) => void;
}
export function Sidebar({ groups, current, select, query, search }: Props) {
  const [collapsed, setCollapsed] = useState(false);
  const entries = [...groups].flatMap(([name, variants]) => {
    const results = variants.filter((p) => matches(p, query));
    if (!results.length) return [];
    const active = results.includes(current);
    const p = active ? current : results[0];
    const multiple = variants.length > 1;
    const expanded = multiple && active && !collapsed;
    return (
      <div key={name} className="palette-group">
        <button
          className="entry"
          aria-current={active}
          aria-expanded={multiple ? expanded : undefined}
          onClick={() => {
            setCollapsed(active && !collapsed);
            select(p);
          }}
        >
          <span className="strip flex overflow-hidden">
            {p.colors.map((c) => (
              <span
                className="flex-1"
                key={c.key}
                style={{ background: value(c) }}
              />
            ))}
          </span>
          <span className="row spread">
            <b>{name}</b>
            {multiple && (
              <small className="row">
                {variants.length}
                <ChevronDown className="ic" aria-hidden="true" />
              </small>
            )}
          </span>
        </button>
        {expanded && (
          <div className="variants">
            {results.map((v) => (
              <button
                key={v.id}
                aria-current={v === current}
                onClick={() => select(v)}
              >
                {variantLabel(v, variants.indexOf(v))}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  });
  return (
    <aside>
      <div className="row spread">
        <h2>Palettes</h2>
        <span id="count" className="muted">
          {number(entries.length)}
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
          onChange={(e) => {
            search(e.target.value);
            setCollapsed(false);
          }}
        />
      </label>
      <nav id="list" aria-label="Palette index">
        {entries.length ? (
          entries
        ) : (
          <div className="empty">No palettes found</div>
        )}
      </nav>
    </aside>
  );
}
