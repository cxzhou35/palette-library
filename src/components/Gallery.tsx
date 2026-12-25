import { matches, previewColors, value, type Palette } from "../lib/palettes";
import { Pattern } from "./Pattern";
import { ColorStrip, PaletteSearch } from "./Sidebar";

const covers = new Map([
  ["Everforest", "Light Medium"],
  ["Kanagawa", "Wave"],
  ["Tokyo Night", "Night"],
]);

interface Props {
  groups: Map<string, Palette[]>;
  query: string;
  search: (text: string) => void;
}

export function Gallery({ groups, query, search }: Props) {
  const cards = [...groups].flatMap(([name, variants]) => {
    const results = variants.filter((p) => matches(p, query));
    if (!results.length) return [];
    const palette =
      results.find((p) => p.subtitle === covers.get(name)) ?? results[0];
    const { fg, bg } = previewColors(palette);
    return (
      <a key={name} className="gallery-card" href={"#palette/" + palette.id}>
        <div
          className="cover"
          style={{ background: value(bg), color: value(fg) }}
        >
          <Pattern palette={palette} background={value(bg)} cover />
        </div>
        <div className="card-caption">
          <div className="row spread">
            <h3>{name}</h3>
            {variants.length > 1 && (
              <small>
                {results.length === 1 && palette.subtitle
                  ? palette.subtitle
                  : variants.length + " variants"}
              </small>
            )}
          </div>
          <ColorStrip palette={palette} />
        </div>
      </a>
    );
  });
  return (
    <main className="gallery">
      <section className="story" aria-labelledby="story-title">
        <h1 id="story-title">Where the Colors Began</h1>
      </section>
      <section aria-labelledby="gallery-title">
        <div className="row spread gallery-heading">
          <h2 id="gallery-title">Palette gallery</h2>
          <PaletteSearch query={query} search={search} />
        </div>
        {cards.length ? (
          <div className="gallery-grid">{cards}</div>
        ) : (
          <p className="empty" role="status">
            No palettes found.{" "}
            <button onClick={() => search("")}>Clear search</button>
          </p>
        )}
      </section>
    </main>
  );
}
