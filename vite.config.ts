import { globSync, readFileSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import { viteSingleFile } from "vite-plugin-singlefile";

export default defineConfig({
  root: "src",
  base: "./",
  plugins: [
    react(),
    tailwind(),
    viteSingleFile(),
    {
      name: "palette-dev-data",
      apply: "serve",
      transformIndexHtml(html) {
        const palettes = globSync("palettes/**/*.json")
          .sort()
          .map((path) => JSON.parse(readFileSync(path, "utf8")));
        return html
          .replace("__FAVICON__", readFileSync("src/favicon.svg", "base64"))
          .replace("__PALETTES__", () =>
            JSON.stringify(palettes).replaceAll("<", "\\u003c"),
          );
      },
      configureServer(server) {
        server.middlewares.use("/offline.html", (_req, res) => {
          res.setHeader("Content-Type", "text/html");
          res.end(readFileSync("docs/index.html"));
        });
      },
    },
  ],
  build: { outDir: "../.browser-build", emptyOutDir: true },
});
