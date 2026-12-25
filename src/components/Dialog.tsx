import { useState, useRef, useEffect, type SubmitEvent } from "react";

export type Modal =
  | { kind: "add" }
  | { kind: "manual"; text: string }
  | { kind: "error"; text: string; title: string };
interface Props {
  modal: Modal;
  families: string[];
  close: () => void;
  add: (raw: unknown[]) => void;
}
export function Dialog({ modal, families, close, add }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [error, setError] = useState(modal.kind === "error" ? modal.text : "");
  useEffect(() => {
    dialog.current!.showModal();
    dialog.current!.querySelector<HTMLTextAreaElement>("#manual")?.select();
  }, []);
  const options = new Set([
    ...families,
    "Blue",
    "Green",
    "Purple",
    "Red",
    "Orange",
    "Yellow",
    "Pink",
    "Brown",
    "Neutral",
    "Multicolor",
  ]);
  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (modal.kind === "add") {
      const data = new FormData(event.currentTarget);
      const field = (key: string) => String(data.get(key) ?? "").trim();
      const colors = field("lines")
        .split(/\n+/)
        .map((line) => {
          const [v, ...name] = line.trim().split(/\s+/);
          return {
            value: v.startsWith("#") ? v : "#" + v,
            name: name.join(" "),
          };
        });
      try {
        if (!field("family")) throw Error("Enter a color family.");
        add([
          {
            family: field("family"),
            name: field("name"),
            origin: field("origin"),
            source: field("url"),
            tags: field("tags").split(/[,，、\s]+/),
            colors,
          },
        ]);
      } catch (err) {
        setError((err as Error).message);
        return;
      }
    }
    dialog.current!.close();
  }
  return (
    <dialog id="modal" ref={dialog} onClose={close} aria-labelledby="heading">
      <form id="form" onSubmit={submit}>
        {modal.kind === "add" ? (
          <>
            <h2 id="heading">Add palette</h2>
            <p>Enter one hex value per line. Color names are optional.</p>
            <div id="fields">
              <label>
                Color family
                <input
                  id="family"
                  name="family"
                  list="families"
                  placeholder="e.g. Blue"
                  required
                />
              </label>
              <datalist id="families">
                {[...options].map((x) => (
                  <option key={x} value={x} />
                ))}
              </datalist>
              <label>
                Theme
                <input
                  id="name"
                  name="name"
                  placeholder="e.g. Ice Blue"
                  required
                />
              </label>
              <label>
                Colors and names
                <textarea
                  id="lines"
                  name="lines"
                  rows={5}
                  required
                  placeholder={"#DCEAF6 Mist\n#3F6FA6 Lake"}
                />
              </label>
              <label>
                Tags (optional)
                <input
                  name="tags"
                  id="tags"
                  placeholder="Separate with commas"
                />
              </label>
              <label>
                Source name (optional)
                <input
                  name="origin"
                  id="origin"
                  placeholder="e.g. SpatialPaw"
                />
              </label>
              <label>
                Source URL (optional)
                <input name="url" id="url" placeholder="https://…" />
              </label>
            </div>
          </>
        ) : modal.kind === "manual" ? (
          <>
            <h2 id="heading">Copy manually</h2>
            <p>Clipboard access is unavailable. Copy the text below.</p>
            <textarea
              id="manual"
              aria-label="Text to copy"
              rows={5}
              readOnly
              value={modal.text}
            />
          </>
        ) : (
          <h2 id="heading">{modal.title}</h2>
        )}
        <p id="error" role="alert">
          {error}
        </p>
        <div className="tools">
          {modal.kind === "add" && (
            <button
              type="button"
              id="cancel"
              className="btn"
              onClick={() => dialog.current!.close()}
            >
              Cancel
            </button>
          )}
          <button className="btn primary" id="ok">
            {modal.kind === "add" ? "Add" : "OK"}
          </button>
        </div>
      </form>
    </dialog>
  );
}
