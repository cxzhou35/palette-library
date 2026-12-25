import {
  type CSSProperties,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Download, Save, Plus } from "lucide-react";
import { m, useReducedMotion } from "motion/react";
import { GitHubMark } from "./components/GitHubMark";
import { Sidebar } from "./components/Sidebar";
import { PaletteRun } from "./components/PaletteRun";
import { PaletteView } from "./components/PaletteView";
import { Dialog, type Modal } from "./components/Dialog";
import { groupPalettes, logoColors, merge, type Palette } from "./lib/palettes";
import { copyText, readFiles, save } from "./lib/files";
import logo from "./favicon.svg?raw";

const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]')!;
const mark = { __html: logo };

function PaletteLogo({ palette }: { palette: Palette }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const svg = logo.replace(
      "<svg ",
      '<svg style="' + ref.current!.style.cssText + '" ',
    );
    icon.href = "data:image/svg+xml," + encodeURIComponent(svg);
  }, [palette]);
  return (
    <span
      className="logo"
      ref={ref}
      aria-hidden="true"
      style={logoColors(palette) as CSSProperties}
      dangerouslySetInnerHTML={mark}
    />
  );
}

export function App({ initial }: { initial: Palette[] }) {
  const [library, setLibrary] = useState(initial);
  const groups = useMemo(() => groupPalettes(library), [library]);
  const [current, select] = useState(initial[0]);
  const [query, search] = useState("");
  const [dirty, setDirty] = useState(false);
  const [modal, setModal] = useState<Modal | null>(null);
  const [message, notify] = useState<{ text: string } | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!message) return;
    const id = setTimeout(() => notify(null), 2600);
    return () => clearTimeout(id);
  }, [message]);
  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);
  async function copy(text: string) {
    if (await copyText(text))
      notify({
        text: text.length < 30 ? "Copied " + text : "CSS variables copied",
      });
    else setModal({ kind: "manual", text });
  }
  function add(raw: unknown[]) {
    const { next, last } = merge(library, raw);
    if (!last) {
      notify({ text: "Already in your library." });
      return;
    }
    setLibrary(next);
    select(last);
    search("");
    setDirty(true);
    notify({
      text:
        "Palettes added — " +
        (next.length - library.length) +
        ". Save the library to keep changes.",
    });
  }
  async function saveLibrary() {
    try {
      await save(library);
      setDirty(false);
      notify({
        text: "Open the downloaded HTML file next time to see your changes.",
      });
    } catch (err) {
      setModal({
        kind: "error",
        title: "Save failed",
        text: (err as Error).message,
      });
    }
  }
  return (
    <>
      <header>
        <div className="brand" lang="zh-Hans">
          <PaletteLogo palette={current} />
          拾色
        </div>
        <div className="header-actions">
          <PaletteRun palette={current} />
          <div className="tools">
            <button
              className="btn"
              id="importBtn"
              aria-label="Import"
              data-tip="Import"
              onClick={() => input.current!.click()}
            >
              <Download className="ic" />
            </button>
            <button
              className={dirty ? "btn dirty" : "btn"}
              id="save"
              aria-label="Save library"
              data-tip="Save library"
              onClick={saveLibrary}
            >
              <Save className="ic" />
            </button>
            <button
              className="btn primary"
              id="add"
              aria-label="Add palette"
              data-tip="Add palette"
              onClick={() => setModal({ kind: "add" })}
            >
              <Plus className="ic" />
            </button>
          </div>
          <a
            className="github-link"
            data-tip="View on GitHub"
            href="https://github.com/cxzhou35/palette-library"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub repository (opens in a new tab)"
          >
            <GitHubMark />
          </a>
        </div>
      </header>
      <div className="layout">
        <Sidebar
          groups={groups}
          current={current}
          query={query}
          search={search}
          select={select}
        />
        <PaletteView
          key={current.id}
          palette={current}
          variants={groups.get(current.name)!}
          select={select}
          copy={copy}
        />
      </div>
      {modal && (
        <Dialog
          modal={modal}
          names={[...groups.keys()]}
          close={() => setModal(null)}
          add={add}
        />
      )}
      <input
        type="file"
        id="file"
        ref={input}
        accept=".json,application/json"
        multiple
        hidden
        onChange={async (e) => {
          const files = Array.from(e.target.files ?? []);
          e.target.value = "";
          if (!files.length) return;
          try {
            add(await readFiles(files));
          } catch (err) {
            setModal({
              kind: "error",
              title: "Import failed",
              text: (err as Error).message + " Your library is unchanged.",
            });
          }
        }}
      />
      <m.div
        id="toast"
        role="status"
        initial={false}
        animate={{ opacity: message ? 1 : 0 }}
        transition={{ duration: reduced ? 0 : 0.14 }}
      >
        {message?.text}
      </m.div>
    </>
  );
}
