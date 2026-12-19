import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "vite";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const cacheDir = join(root, "node_modules", ".cache");
mkdirSync(cacheDir, { recursive: true });
// Dentro de node_modules para o Node resolver react e react-dom no bundle SSR.
const ssrDir = mkdtempSync(join(cacheDir, "site-prerender-"));

try {
  await build({
    root,
    logLevel: "error",
    build: {
      ssr: "src/prerender.tsx",
      outDir: ssrDir,
      emptyOutDir: true,
      copyPublicDir: false,
      rollupOptions: { output: { entryFileNames: "prerender.mjs" } },
    },
  });

  const { renderHome, renderPoUi, renderEcos } = await import(
    pathToFileURL(join(ssrDir, "prerender.mjs")).href
  );

  const pages = [
    ["index.html", renderHome()],
    ["po-ui.html", renderPoUi()],
    ["po-ui/index.html", renderPoUi()],
    ["ecos-de-hermes.html", renderEcos()],
    ["ecos-de-hermes/index.html", renderEcos()],
  ];

  for (const [file, markup] of pages) {
    const target = join(dist, file);
    const html = readFileSync(target, "utf8");
    const rootDiv = '<div id="root"></div>';
    if (!html.includes(rootDiv)) {
      throw new Error(`Elemento raiz não encontrado em dist/${file}.`);
    }
    writeFileSync(target, html.replace(rootDiv, `<div id="root">${markup}</div>`));
  }

  console.log(
    "Páginas pré-renderizadas em dist/index.html, dist/po-ui/index.html e dist/ecos-de-hermes/index.html.",
  );
} finally {
  rmSync(ssrDir, { recursive: true, force: true });
}
