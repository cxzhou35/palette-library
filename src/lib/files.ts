import type { Palette } from "./palettes";

const pristine = document.documentElement.cloneNode(true) as HTMLElement;
export function download(file: string, data: string, type: string) {
  const url = URL.createObjectURL(new Blob([data], { type }));
  const a = document.createElement("a");
  a.href = url;
  a.download = file;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
export async function save(library: Palette[]) {
  const doc = import.meta.env.DEV
    ? new DOMParser().parseFromString(
        await (await fetch("/offline.html")).text(),
        "text/html",
      ).documentElement
    : (pristine.cloneNode(true) as HTMLElement);
  doc.querySelector("#data")!.textContent = JSON.stringify(library).replaceAll(
    "<",
    "\\u003c",
  );
  download(
    "palette-library-" + library.length + ".html",
    "<!doctype html>\n" + doc.outerHTML,
    "text/html;charset=utf-8",
  );
}
export async function readFiles(files: File[]) {
  const raw: unknown[] = [];
  for (const file of files) {
    if (file.size > 5000000) throw Error("Each JSON file must be under 5 MB.");
    const data = JSON.parse((await file.text()).replace(/^\uFEFF/, ""));
    if (Array.isArray(data)) {
      for (const entry of data) raw.push(entry);
    } else raw.push(data);
  }
  return raw;
}
export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const field = document.createElement("textarea");
    field.value = text;
    document.body.append(field);
    field.select();
    try {
      return document.execCommand("copy");
    } catch {
      return false;
    } finally {
      field.remove();
    }
  }
}
