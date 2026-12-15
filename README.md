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
npm run dev       # servidor local em http://localhost:5173
npm run build     # gera dist/ com tsc -b && vite build
npm run lint      # ESLint
npm run check     # checagem de fumaça do dist/ (rodar após o build)
npm run cv        # gera public/curriculo-luiz-gustavo.pdf a partir de scripts/cv/curriculo.html
npm run preview   # serve o dist/ localmente
```

## Estrutura

- `src/components/`: seções e componentes visuais (`Intro`, `Work`, `PoUiCase`, `Projects`, `Education`, `Certification`, `Contact`, `Navigation`).
- `src/data/projects.ts`: dados dos projetos exibidos na vitrine.
- `src/assets/`: imagens locais otimizadas de projetos e certificações.
- `public/`: `CNAME`, `robots.txt`, `sitemap.xml`, `og-image.png`, `luiz-gustavo.webp`, `curriculo-luiz-gustavo.pdf` e `favicon.png`.
- `scripts/cv/curriculo.html` e `scripts/build-cv.mjs`: fonte e gerador do currículo em PDF (usa Chrome ou Edge instalado; `CHROME_PATH` sobrescreve o caminho).
- `scripts/check-site.mjs`: confere domínio, metadados, arquivos públicos e conteúdo essencial no build.
- `index.html`: metadados, Open Graph, Twitter Card e JSON-LD.

## Deploy

Todo push em `master` dispara `.github/workflows/deploy-page.yaml`, que roda `npm ci`, lint, build, a checagem de fumaça e publica `dist/` no branch `gh-pages`. O domínio oficial é `https://luizvasconcellos.com.br/`, mantido também em `public/CNAME`.

Não fazer force-push nem mexer em `develop` ou `gh-pages` manualmente.
