# Portfólio de Luiz Gustavo

Código do meu site pessoal: [luizvasconcellos.com.br](https://luizvasconcellos.com.br/).

## Propósito

O site existe para apresentar, em poucos minutos, quem eu sou e o que eu construo. Ele reúne trajetória profissional, projetos autorais, formação, certificações e contato em um só lugar, para recrutadores, equipes de engenharia e qualquer pessoa interessada no meu trabalho.

Mais do que listar tecnologias, ele procura mostrar decisões e bastidores. A página Contribuições no PO UI explica o que mudou na biblioteca, no portal e na experiência de quem desenvolve, com capturas reais e links para o histórico público. A página Ecos de Hermes abre com a POC com agentes em operação assistida (simulação, números datados e limites) e depois mostra como o app transforma matéria em vídeo, as tecnologias por camada e a história em cinco fases, com capturas reais e blocos de detalhes recolhíveis.

## O que você encontra

- **Home (`/`)**: resumo profissional, experiência, vitrine das entregas no PO UI, projetos em destaque, formação, certificações e contato.
- **Contribuições no PO UI (`/po-ui/`)**: detalhes das entregas no PO UI, como o `po-timepicker`, o tamanho por nível de acessibilidade, Angular 22, previews ao vivo, busca global e tema Evo.
- **Por dentro do Ecos de Hermes (`/ecos-de-hermes/`)**: a POC com nove agentes (OpenBot + OpenCode), com a simulação da equipe em conversa e o papel de cada agente recolhível; como o app transforma matéria em vídeo em seis etapas; tecnologias por camada em tags visíveis; a história em cinco fases com detalhes recolhíveis; avanços; e o canal Eventos em Foco.
- **Currículo em PDF**: versão de uma página em `public/curriculo-luiz-gustavo.pdf`.

## Stack

- React 18 + TypeScript
- Vite 6
- Tailwind CSS 3 + shadcn/ui (Radix Slot e `cva`)
- lucide-react para ícones

## Como rodar

```bash
npm install
npm run dev       # servidor local em http://localhost:5173 (e /po-ui/, /ecos-de-hermes/)
npm run build     # tsc -b, vite build e pré-renderização estática em dist/
npm run lint      # ESLint
npm run check     # checagem de fumaça do dist/ (rodar após o build)
npm run cv        # gera public/curriculo-luiz-gustavo.pdf a partir de scripts/cv/curriculo.html
npm run preview   # serve o dist/ localmente
```

## Estrutura

- `src/components/`: seções e componentes visuais (`Intro`, `Work`, `PoUiShowcase`, `Projects`, `Education`, `Certification`, `Contact`, `Navigation`) e as páginas de detalhes `PoUiDetail` e `EcosDetail`; `AgentFlowSimulation` anima a conversa entre os nove agentes no estilo do OpenBot, com avatares próprios, pausa e respeito a `prefers-reduced-motion`.
- `po-ui.html` e `src/po-ui.tsx`: entrada da página `/po-ui/`, com as contribuições no PO UI e metadados próprios.
- `ecos-de-hermes.html` e `src/ecos-de-hermes.tsx`: entrada da página `/ecos-de-hermes/`, com a história do Ecos de Hermes e metadados próprios.
- `src/data/projects.ts`: dados dos projetos exibidos na vitrine; o cartão do Ecos de Hermes aponta para `/ecos-de-hermes/`.
- `src/lib/tenure.ts`: período e tempo em cada cargo a partir de mês/ano; o cargo sem data de fim usa o mês atual e a diferença em meses não conta o mês inicial duas vezes.
- `src/prerender.tsx` e `scripts/prerender.mjs`: pré-renderizam a home e as páginas `/po-ui/` e `/ecos-de-hermes/` no build, para que o conteúdo essencial exista no HTML sem depender de JavaScript.
- `src/assets/`: imagens locais otimizadas de projetos, certificações, capturas do portal do PO UI (`src/assets/po-ui/`); em `src/assets/ecos/`, capturas do app, quadro de vídeo e marca atual do canal (logo completa, avatar e banner), além dos avatares dos agentes em `src/assets/ecos/agents/`.
- `public/`: `CNAME`, `robots.txt`, `sitemap.xml`, `og-image.png`, `luiz-gustavo.webp`, `curriculo-luiz-gustavo.pdf` e `favicon.png`.
- `scripts/cv/curriculo.html` e `scripts/build-cv.mjs`: fonte e gerador do currículo em PDF (usa Chrome ou Edge instalado; `CHROME_PATH` sobrescreve o caminho).
- `scripts/check-site.mjs`: confere domínio, metadados, arquivos públicos, pré-renderização, âncoras, ordem das seções e conteúdo das páginas do PO UI e do Ecos de Hermes, cálculo de tempo de experiência e conteúdo essencial no build.
- `index.html`: metadados, Open Graph, Twitter Card e JSON-LD.
- `vite.config.ts`: três pontos de entrada (`index.html`, `po-ui.html` e `ecos-de-hermes.html`) e rotas limpas `/po-ui/` e `/ecos-de-hermes/` no dev e no build.

## Deploy

Todo push em `master` dispara `.github/workflows/deploy-page.yaml`, que roda `npm ci`, lint, build, a checagem de fumaça e publica `dist/` no branch `gh-pages`. O build gera `dist/index.html`, `dist/po-ui/index.html` e `dist/ecos-de-hermes/index.html` pré-renderizados (além de `dist/po-ui.html` e `dist/ecos-de-hermes.html`). O domínio oficial é `https://luizvasconcellos.com.br/`, mantido também em `public/CNAME`; as páginas de detalhes ficam em `https://luizvasconcellos.com.br/po-ui/` e `https://luizvasconcellos.com.br/ecos-de-hermes/`.

Não fazer force-push nem mexer em `develop` ou `gh-pages` manualmente.
