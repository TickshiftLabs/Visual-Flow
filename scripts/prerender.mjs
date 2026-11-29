// Writes the landing page into dist/index.html as finished HTML, so search
// engines and link previews can read it without running any JavaScript.
// Runs after `vite build` (see "build" in package.json).
//
// The editor is not prerendered: it needs a browser to do anything.

import { readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "vite";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const PAGE = join(ROOT, "dist", "index.html");
const WORK = join(ROOT, "dist", ".prerender");
const SLOT = "<!--landing-->";

// A copy of the page's code that runs in Node instead of the browser.
await build({
  root: ROOT,
  logLevel: "warn",
  build: {
    ssr: "app/landing-page/entry.server.tsx",
    outDir: WORK,
    emptyOutDir: true,
    copyPublicDir: false,
    rolldownOptions: { input: "app/landing-page/entry.server.tsx" },
  },
});

try {
  const entry = readdirSync(WORK).find((name) => /^entry\.server\.m?js$/.test(name));
  if (!entry) throw new Error(`no entry.server file in ${WORK}`);
  const { render } = await import(pathToFileURL(join(WORK, entry)).href);

  const page = readFileSync(PAGE, "utf8");
  if (!page.includes(SLOT)) throw new Error(`${PAGE} has no ${SLOT} to fill`);
  const html = render();
  if (!html.includes("<main")) throw new Error("the landing page rendered without its <main>");
  writeFileSync(PAGE, page.replace(SLOT, () => html));
  console.log(`prerendered the landing page into dist/index.html (${(html.length / 1024).toFixed(0)} KB of HTML)`);
} finally {
  rmSync(WORK, { recursive: true, force: true });
}
