import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import ts from "typescript";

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
const headHtml = html.slice(0, html.indexOf("</head>"));
assert.ok(
  !headHtml.includes("iamtheluiz.github.io"),
  "O cabeçalho do HTML ainda aponta para o domínio antigo do GitHub Pages.",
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

for (const text of [
  "O que eu construí no PO UI",
  "po-timepicker",
  "61 pastas de componentes e subcomponentes",
  "A ideia do preview já existia",
  "pesquisa de melhoria do portal",
  "Publiquei os pacotes da biblioteca em 20 versões entre 2025 e 2026",
  "Média global: 9,21 / 10 (ponderada pela carga horária das 32 disciplinas)",
  "Uso ferramentas de IA no desenvolvimento: GitHub Copilot e Devin (uso anterior na TOTVS), Kiro (atual, na TOTVS) e OpenCode (projetos pessoais).",
  "PO Poker",
]) {
  expectIncludes(html, text, "HTML pré-renderizado (home)");
}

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
const sitemap = readFileSync(join(dist, "sitemap.xml"), "utf8");
expectIncludes(sitemap, `<loc>${siteUrl}</loc>`, "sitemap.xml");
expectIncludes(sitemap, `<loc>${siteUrl}po-ui/</loc>`, "sitemap.xml (PO UI)");
assert.ok(
  statSync(join(dist, "og-image.png")).size > 20000,
  "og-image.png parece incompleta.",
);

const tenureJs = ts.transpileModule(
  readFileSync(join(root, "src/lib/tenure.ts"), "utf8"),
  {
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ES2020,
    },
  },
).outputText;
const tenure = await import(
  `data:text/javascript;base64,${Buffer.from(tenureJs).toString("base64")}`
);
assert.equal(
  tenure.tenureLabel({ year: 2025, month: 3 }, undefined, new Date(2026, 11, 16)),
  "1 ano e 9 meses",
  "Tempo no cargo atual",
);
assert.equal(
  tenure.tenureLabel({ year: 2022, month: 3 }, { year: 2023, month: 1 }),
  "10 meses",
  "Tempo no DevOps Consultant",
);
assert.equal(
  tenure.tenureLabel({ year: 2023, month: 1 }, { year: 2024, month: 1 }),
  "1 ano",
  "Tempo no Desenvolvedor Full Stack",
);
assert.equal(tenure.formatTenure(0), "menos de 1 mês");
assert.equal(tenure.formatTenure(1), "1 mês");
assert.equal(tenure.formatTenure(13), "1 ano e 1 mês");
assert.equal(
  tenure.periodLabel({ year: 2025, month: 3 }),
  "Março de 2025 - Atualmente",
);
assert.equal(
  tenure.periodLabel({ year: 2022, month: 3 }, { year: 2023, month: 1 }),
  "Março de 2022 - Janeiro de 2023",
);

const assetsDir = join(dist, "assets");
const bundleText = (pageHtml) => {
  const files = [
    ...pageHtml.matchAll(/(?:src|href)="\/assets\/([^"]+\.js)"/g),
  ].map((match) => match[1]);
  assert.ok(files.length > 0, "Bundle JavaScript não encontrado em dist/assets.");
  return files
    .map((file) => readFileSync(join(assetsDir, file), "utf8"))
    .join("\n");
};
const bundle = bundleText(html);

for (const text of [
  "Engenheiro de Plataforma e Developer Experience",
  "Analista de Frontend",
  "Duração:",
  "menos de 1 mês",
  "PO UI",
  "O que eu construí no PO UI",
  "Componente do zero",
  "po-timepicker",
  "Previews ao vivo",
  "Busca global",
  "Tema Evo",
  "Ver todas as contribuições no PO UI",
  "61 pastas de componentes e subcomponentes",
  "A ideia do preview já existia",
  "pesquisa de melhoria do portal",
  "Publiquei os pacotes da biblioteca em 20 versões entre 2025 e 2026",
  "Otimizei a animação do ícone de carregamento",
  "Angular 22",
  "Média global: 9,21 / 10 (ponderada pela carga horária das 32 disciplinas)",
  "Uso ferramentas de IA no desenvolvimento: GitHub Copilot e Devin (uso anterior na TOTVS), Kiro (atual, na TOTVS) e OpenCode (projetos pessoais).",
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

for (const image of [
  "po-ui-v22-home",
  "po-ui-v22-components",
  "po-ui-v22-components-list",
  "po-ui-v22-search",
  "po-ui-v22-previews-card",
  "po-ui-timepicker-card",
  "po-ui-timepicker",
  "po-ui-a11y-aaa",
  "po-ui-a11y-aa",
]) {
  assert.ok(
    readdirSync(assetsDir).some(
      (file) => file.startsWith(`${image}-`) && file.endsWith(".webp"),
    ),
    `Imagem ${image}.webp está faltando em dist/assets.`,
  );
}

const detailUrl = `${siteUrl}po-ui/`;
const detailPath = join(dist, "po-ui", "index.html");
assert.ok(
  existsSync(detailPath),
  "dist/po-ui/index.html não existe. A página de detalhes do PO UI não foi gerada.",
);
const detailHtml = readFileSync(detailPath, "utf8");
expectIncludes(detailHtml, '<html lang="pt-BR">', "Idioma (PO UI)");
expectIncludes(
  detailHtml,
  "<title>PO UI: po-timepicker, Angular 22 e acessibilidade | Luiz Gustavo</title>",
  "Título (PO UI)",
);
expectIncludes(
  detailHtml,
  'content="Contribuições no PO UI: po-timepicker do zero, acessibilidade em escala, Angular 22, previews ao vivo, busca global e tema Evo, com capturas reais do portal. Por Luiz Gustavo."',
  "Descrição (PO UI)",
);
expectIncludes(
  detailHtml,
  `<link rel="canonical" href="${detailUrl}" />`,
  "Canonical (PO UI)",
);
expectIncludes(
  detailHtml,
  `property="og:url" content="${detailUrl}"`,
  "og:url (PO UI)",
);
expectIncludes(
  detailHtml,
  `<script type="module" crossorigin src="/assets/`,
  "Bundle da página do PO UI",
);

for (const text of [
  "Por dentro do PO UI",
  "Resumo em 30 segundos",
  "po-timepicker do zero",
  "61 pastas de componentes e subcomponentes",
  "A ideia do preview já existia",
  "Publiquei os pacotes da biblioteca em 20 versões entre 2025 e 2026",
  "Remoção prevista para a v24",
]) {
  expectIncludes(detailHtml, text, "HTML pré-renderizado (PO UI)");
}

for (const [label, pageHtml] of [
  ["Home", html],
  ["PO UI", detailHtml],
]) {
  for (const [, asset] of pageHtml.matchAll(/src="(\/assets\/[^"]+)"/g)) {
    assert.ok(
      existsSync(join(dist, asset.slice(1))),
      `${label}: asset do HTML pré-renderizado não existe em dist${asset}.`,
    );
  }
}

const detailBundle = bundleText(detailHtml);

for (const text of [
  "Por dentro do PO UI",
  "Contribuições no PO UI",
  "Um campo de horário construído do zero",
  "Teclado e leitor de tela",
  "12h, 24h e segundos",
  "Pronto para formulários",
  "Entrou na versão 21.9.0",
  "Acessibilidade que muda a biblioteca inteira",
  "AAA · Espaçoso.",
  "AA · Compacto.",
  "61 pastas de componentes e subcomponentes",
  "139 arquivos alterados",
  "Resumo em 30 segundos",
  "A ideia do preview já existia",
  "Publiquei os pacotes da biblioteca em 20 versões entre 2025 e 2026",
  "Antes, trocar o nível de acessibilidade",
  "Nível de acessibilidade alterado",
  "Tamanhos continuam os antigos",
  "Recarregar a página",
  "Evento do próprio navegador",
  "Cada componente recalcula o tamanho",
  "PoUiThemeChange",
  "CustomEvent",
  "Um atributo no lugar de classes",
  "p-size",
  "Antes · classes por nível",
  "Agora · atributo de tamanho",
  "removeu 497 linhas e somou 235",
  "PR #858 · estilos no po-style",
  "O componente aparece funcionando",
  "Achar o que precisa sem caçar no menu",
  "Um tema novo sem quebrar o que existe",
  "O que sustenta cada entrega",
  "Releases da v22",
  "Angular 22",
  "Segurança e CI",
  "Retrocompatível",
  "Remoção prevista para a v24",
  "Fontes públicas:",
  "No GitHub:",
  "meus commits na 22.x.x",
  "meus PRs no PO UI",
  "Quer conversar sobre isso?",
  "Baixar currículo",
  "Capturas do portal público po-ui.io, feitas em dezembro de 2026.",
]) {
  expectIncludes(detailBundle, text, "Bundle do PO UI");
}

for (const ref of [
  "/pull/2781",
  "/pull/2821",
  "/pull/2722",
  "/pull/858",
  "/commit/9311803b44e7e1be48b50a9af00f4c8b96a362fe",
  "/commit/2693b40c04e3b8969c3b246f08bd408e77da433e",
  "/commit/b9f66316279f2073cd4d7e074b1d59361d489184",
  "/commit/875aaf9300be6f92e8a0d81162974f2f4de5272c",
  "/commit/d0ee2ad082a051667d8c7f6c9b7c776227d33752",
  "/pull/2440",
  "/pull/2467",
  "/pull/2604",
  "/pull/3010",
  "/releases/tag/v",
]) {
  expectIncludes(detailBundle, ref, "Referência no GitHub (PO UI)");
}

console.log("Checagem de fumaça concluída: metadados, domínio, HTML pré-renderizado, página do PO UI, cálculo de tempo de experiência e conteúdo essencial estão presentes.");
