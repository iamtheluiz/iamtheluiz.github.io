# Site pessoal de Luiz Gustavo

Portfólio profissional em pt-BR de Luiz Gustavo, Engenheiro de Plataforma e Developer Experience. O site reúne posicionamento, experiência, projetos, formação, certificações e contato, com identidade sóbria: fundo claro, tipografia firme, cinza/neutro e acento ciano discreto.

## Stack

- React 18 + TypeScript
- Vite 6
- Tailwind CSS 3 + shadcn/ui (Radix Slot e `cva`)
- lucide-react para ícones

## Como rodar

```bash
npm install
npm run dev       # servidor local em http://localhost:5173 (e /po-ui/)
npm run build     # tsc -b, vite build e pré-renderização estática em dist/
npm run lint      # ESLint
npm run check     # checagem de fumaça do dist/ (rodar após o build)
npm run cv        # gera public/curriculo-luiz-gustavo.pdf a partir de scripts/cv/curriculo.html
npm run preview   # serve o dist/ localmente
```

## Estrutura

- `src/components/`: seções e componentes visuais (`Intro`, `Work`, `PoUiShowcase`, `Projects`, `Education`, `Certification`, `Contact`, `Navigation`) e a página de detalhes `PoUiDetail`.
- `po-ui.html` e `src/po-ui.tsx`: entrada da página `/po-ui/`, com o estudo de caso do PO UI (po-timepicker, acessibilidade em escala, Angular 22, portal e tema) e metadados próprios.
- `src/data/projects.ts`: dados dos projetos exibidos na vitrine.
- `src/lib/tenure.ts`: período e tempo em cada cargo a partir de mês/ano; o cargo sem data de fim usa o mês atual e a diferença em meses não conta o mês inicial duas vezes.
- `src/prerender.tsx` e `scripts/prerender.mjs`: pré-renderizam a home e a página `/po-ui/` no build, para que o conteúdo essencial exista no HTML sem depender de JavaScript.
- `src/assets/`: imagens locais otimizadas de projetos, certificações e capturas do portal do PO UI (`src/assets/po-ui/`).
- `public/`: `CNAME`, `robots.txt`, `sitemap.xml`, `og-image.png`, `luiz-gustavo.webp`, `curriculo-luiz-gustavo.pdf` e `favicon.png`.
- `scripts/cv/curriculo.html` e `scripts/build-cv.mjs`: fonte e gerador do currículo em PDF (usa Chrome ou Edge instalado; `CHROME_PATH` sobrescreve o caminho).
- `scripts/check-site.mjs`: confere domínio, metadados, arquivos públicos, pré-renderização, cálculo de tempo de experiência, página do PO UI e conteúdo essencial no build.
- `index.html`: metadados, Open Graph, Twitter Card e JSON-LD.
- `vite.config.ts`: dois pontos de entrada (`index.html` e `po-ui.html`) e rota limpa `/po-ui/` no dev e no build.

## Deploy

Todo push em `master` dispara `.github/workflows/deploy-page.yaml`, que roda `npm ci`, lint, build, a checagem de fumaça e publica `dist/` no branch `gh-pages`. O build gera `dist/index.html` e `dist/po-ui/index.html` pré-renderizados (além de `dist/po-ui.html`). O domínio oficial é `https://luizvasconcellos.com.br/`, mantido também em `public/CNAME`; a página de detalhes fica em `https://luizvasconcellos.com.br/po-ui/`.

Não fazer force-push nem mexer em `develop` ou `gh-pages` manualmente.
