import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const dist = join(root, "dist");
const siteUrl = "https://luizvasconcellos.com.br/";

const expectIncludes = (content, text, label) => {
  assert.ok(content.includes(text), `${label}: esperado encontrar "${text}"`);
};

const htmlPath = join(dist, "index.html");
assert.ok(
  existsSync(htmlPath),
  "dist/index.html não existe. Rode npm run build antes da checagem.",
);

const html = readFileSync(htmlPath, "utf8");

expectIncludes(html, '<html lang="pt-BR">', "Idioma");
expectIncludes(
  html,
  "<title>Luiz Gustavo – Engenheiro de Plataforma e Developer Experience | Portfólio</title>",
  "Título",
);
expectIncludes(html, `<link rel="canonical" href="${siteUrl}" />`, "Canonical");
expectIncludes(html, `property="og:url" content="${siteUrl}"`, "og:url");
expectIncludes(
  html,
  `property="og:image" content="${siteUrl}og-image.png"`,
  "og:image",
);
expectIncludes(
  html,
  `name="twitter:image" content="${siteUrl}og-image.png"`,
  "twitter:image",
);
expectIncludes(html, 'property="og:image:width" content="1200"', "og:image:width");
expectIncludes(html, 'property="og:image:height" content="630"', "og:image:height");
assert.ok(
  !html.includes("iamtheluiz.github.io"),
  "O HTML ainda aponta para o domínio antigo do GitHub Pages.",
);
assert.ok(
  !html.includes("Desenvolvedor Frontend e Full Stack"),
  "A headline antiga voltou ao HTML.",
);

const ldMatch = html.match(
  /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
);
assert.ok(ldMatch, "JSON-LD ausente no HTML.");
const person = JSON.parse(ldMatch[1]);
assert.equal(person["@type"], "Person");
assert.equal(person.url, siteUrl);
assert.equal(person.image, `${siteUrl}luiz-gustavo.webp`);
assert.equal(person.jobTitle, "Analista de Frontend");
assert.equal(person.worksFor.name, "TOTVS");
assert.equal(
  person.sameAs.find((url) => url.includes("linkedin.com")),
  "https://www.linkedin.com/in/luiz-gustavo-da-silva-vasconcellos/",
);

for (const file of [
  "CNAME",
  "og-image.png",
  "luiz-gustavo.webp",
  "robots.txt",
  "sitemap.xml",
  "curriculo-luiz-gustavo.pdf",
]) {
  assert.ok(existsSync(join(dist, file)), `dist/${file} está faltando.`);
}

const curriculoPath = join(dist, "curriculo-luiz-gustavo.pdf");
assert.ok(
  readFileSync(curriculoPath).subarray(0, 5).equals(Buffer.from("%PDF-")),
  "curriculo-luiz-gustavo.pdf não parece um PDF válido.",
);
assert.ok(
  statSync(curriculoPath).size > 20000,
  "curriculo-luiz-gustavo.pdf parece incompleto.",
);
assert.equal(
  readFileSync(join(dist, "CNAME"), "utf8").trim(),
  "luizvasconcellos.com.br",
);
expectIncludes(
  readFileSync(join(dist, "robots.txt"), "utf8"),
  `Sitemap: ${siteUrl}sitemap.xml`,
  "robots.txt",
);
expectIncludes(
  readFileSync(join(dist, "sitemap.xml"), "utf8"),
  `<loc>${siteUrl}</loc>`,
  "sitemap.xml",
);
assert.ok(
  statSync(join(dist, "og-image.png")).size > 20000,
  "og-image.png parece incompleta.",
);

const assetsDir = join(dist, "assets");
const bundleName = readdirSync(assetsDir).find((file) =>
  /^index-.*\.js$/.test(file),
);
assert.ok(bundleName, "Bundle JavaScript não encontrado em dist/assets.");
const bundle = readFileSync(join(assetsDir, bundleName), "utf8");

for (const text of [
  "Engenheiro de Plataforma e Developer Experience",
  "Analista de Frontend",
  "PO UI",
  "O que eu construí no PO UI",
  "O que entrou na v22",
  "Preview de componentes",
  "Busca global",
  "Tema Evo, sem quebrar o antigo",
  "Angular 22",
  "Baixar currículo",
  "PO Poker",
  "Projeto independente, não oficial do PO UI/TOTVS.",
  "Ecos de Hermes",
  "CONTECSI",
  "São Paulo",
  "Inglês: leitura e escuta, nível C2 (EF SET 72/100)",
  "Atuo no PO UI, a biblioteca open source de componentes Angular da TOTVS. Cargo formal: Analista de Frontend (TOTVS, desde mar/2025).",
  "luiz.s.vasconcellos@gmail.com",
  "Pular para o conteúdo",
]) {
  expectIncludes(bundle, text, "Bundle");
}

console.log("Checagem de fumaça concluída: metadados, domínio e conteúdo essencial estão presentes.");
