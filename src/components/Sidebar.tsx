import { useState } from "react";
import { ChevronDown, LayoutGrid, Search } from "lucide-react";
import {
  matches,
  value,
  number,
  variantLabel,
  type Palette,
} from "../lib/palettes";

export function ColorStrip({ palette: p }: { palette: Palette }) {
  return (
    <span className="strip flex overflow-hidden">
      {p.colors.map((c) => (
        <span className="flex-1" key={c.key} style={{ background: value(c) }} />
      ))}
    </span>
  );
}

interface SearchProps {
  query: string;
  search: (text: string) => void;
}
export function PaletteSearch({ query, search }: SearchProps) {
  return (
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
  );
}

interface Props {
  groups: Map<string, Palette[]>;
  current: Palette;
  select: (p: Palette) => void;
}
export function Sidebar({ groups, current, select }: Props) {
  const [query, search] = useState("");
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
          <ColorStrip palette={p} />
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
        <h2>
          <a href="#gallery">
            <LayoutGrid className="ic" />
            Gallery
          </a>
        </h2>
        <span id="count" className="muted">
          {number(entries.length)}
        </span>
      </div>
      <PaletteSearch
        query={query}
        search={(next) => {
          search(next);
          setCollapsed(false);
        }}
      />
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
