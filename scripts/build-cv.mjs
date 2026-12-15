import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const source = join(root, "scripts", "cv", "curriculo.html");
const output = join(root, "public", "curriculo-luiz-gustavo.pdf");

const candidates = [
  process.env.CHROME_PATH,
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
].filter(Boolean);

const browser = candidates.find((candidate) => existsSync(candidate));
if (!browser) {
  console.error("Chrome ou Edge não encontrado. Defina CHROME_PATH.");
  process.exit(1);
}

const profile = mkdtempSync(join(tmpdir(), "curriculo-chrome-"));
mkdirSync(dirname(output), { recursive: true });

const result = spawnSync(
  browser,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-first-run",
    `--user-data-dir=${profile}`,
    "--no-pdf-header-footer",
    "--run-all-compositor-stages-before-draw",
    "--virtual-time-budget=3000",
    `--print-to-pdf=${output}`,
    pathToFileURL(source).href,
  ],
  { stdio: "pipe", encoding: "utf8" },
);

rmSync(profile, { recursive: true, force: true });

if (result.status !== 0 || !existsSync(output)) {
  console.error(result.stderr || result.stdout || "Falha ao gerar o PDF.");
  process.exit(1);
}

console.log(`Currículo gerado em ${relative(root, output)}.`);
