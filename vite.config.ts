import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import * as site from "./constants/site.ts";

/**
 * Fills {{NAME}} in index.html and editor.html from constants/site.ts, so
 * titles and descriptions are written in one place.
 */
function siteText(): Plugin {
  const values: Record<string, string> = site;
  const escape = (text: string) =>
    text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  return {
    name: "site-text",
    transformIndexHtml: {
      order: "pre",
      handler: (html) =>
        html.replace(/\{\{(\w+)\}\}/g, (_, name: string) => {
          if (!(name in values)) throw new Error(`{{${name}}} is not exported by constants/site.ts`);
          return escape(values[name]);
        }),
    },
  };
}

export default defineConfig({
  // Two separate pages, the landing page and the editor, with no router.
  // An address that matches neither is "not found" instead of the landing page.
  appType: "mpa",
  plugins: [react(), tailwindcss(), siteText()],
  // "@/…" imports, as set under "paths" in tsconfig.json.
  resolve: { tsconfigPaths: true },
  // The browser tests and the recording scripts expect this address.
  server: { port: 3000, strictPort: true },
  build: {
    // The 3D library is about 510 kB and is only fetched when the 3D view opens.
    chunkSizeWarningLimit: 600,
    rolldownOptions: {
      // editor.html is served at /editor. The host must map /editor to
      // editor.html; most static hosts do, some need a setting for it.
      // 404.html is what the host shows for any address that isn't a page.
      input: { index: "index.html", editor: "editor.html", notFound: "404.html" },
    },
  },
});
