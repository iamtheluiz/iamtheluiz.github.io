import { useEffect, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Clock,
  Copy,
  ExternalLink,
  FileDown,
  Gauge,
  GitBranch,
  Keyboard,
  Layers,
  LayoutGrid,
  Lightbulb,
  Mail,
  Palette,
  Rocket,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import a11yAa from "@/assets/po-ui/po-ui-a11y-aa.webp";
import a11yAaa from "@/assets/po-ui/po-ui-a11y-aaa.webp";
import componentsGrid from "@/assets/po-ui/po-ui-v22-components.webp";
import componentsList from "@/assets/po-ui/po-ui-v22-components-list.webp";
import homeShot from "@/assets/po-ui/po-ui-v22-home.webp";
import searchShot from "@/assets/po-ui/po-ui-v22-search.webp";
import timepickerShot from "@/assets/po-ui/po-ui-timepicker.webp";
import { Button } from "./ui/button";

const anchors = [
  { href: "#timepicker", label: "po-timepicker" },
  { href: "#acessibilidade", label: "Acessibilidade" },
  { href: "#previews", label: "Previews ao vivo" },
  { href: "#busca", label: "Busca global" },
  { href: "#tema", label: "Tema Evo" },
  { href: "#bastidores", label: "Bastidores" },
];

const facts = [
  "TOTVS · PO UI open source",
  "Angular 22 · v22.0.0",
  "po-timepicker · v21.9.0",
];

const evoColors = ["#1D1D30", "#576BB9", "#F94485", "#FAFBFB"];

const externalLinkClass =
  "inline-flex items-center gap-1.5 font-medium text-cyan-800 underline decoration-cyan-700/30 underline-offset-4 transition-colors hover:decoration-cyan-700";

const repoUrl = "https://github.com/po-ui/po-angular";
const poStyleUrl = "https://github.com/po-ui/po-style";

type SourceRef = {
  label: string;
  href: string;
  title?: string;
};

const sourceRefs: Record<string, SourceRef[]> = {
  timepicker: [
    {
      label: "PR #2781 · componente",
      href: `${repoUrl}/pull/2781`,
      title: "feat(timepicker): implementa componente po-timepicker",
    },
    {
      label: "PR #2821 · teclado e interação",
      href: `${repoUrl}/pull/2821`,
      title: "refactor(timepicker): aprimora interação do componente",
    },
  ],
  accessibility: [
    {
      label: "PR #2722 · componentes",
      href: `${repoUrl}/pull/2722`,
      title: "feat(components): alterna size por nível de acessibilidade",
    },
    {
      label: "PR #858 · estilos no po-style",
      href: `${poStyleUrl}/pull/858`,
      title: "feat(components): alterna size por nível de acessibilidade (po-style)",
    },
  ],
  previews: [
    {
      label: "commit 9311803b · previews ao vivo",
      href: `${repoUrl}/commit/9311803b44e7e1be48b50a9af00f4c8b96a362fe`,
      title: "feat(portal): aprimora listagem de componentes com previews ao vivo",
    },
  ],
  search: [
    {
      label: "commit 2693b40c · busca, menu e home",
      href: `${repoUrl}/commit/2693b40c04e3b8969c3b246f08bd408e77da433e`,
      title:
        "feat(portal): aprimora experiência do portal com busca, menu e nova home",
    },
  ],
  theme: [
    {
      label: "commit b9f66316 · tema Evo",
      href: `${repoUrl}/commit/b9f66316279f2073cd4d7e074b1d59361d489184`,
      title: "feat(theme): implementa novo tema Evo",
    },
    {
      label: "commit 875aaf93 · tema anterior como legado",
      href: `${repoUrl}/commit/875aaf9300be6f92e8a0d81162974f2f4de5272c`,
      title: "refactor(theme): deprecia o tema padrão anterior",
    },
  ],
  angular: [
    {
      label: "commit d0ee2ad0 · Angular 22",
      href: `${repoUrl}/commit/d0ee2ad082a051667d8c7f6c9b7c776227d33752`,
      title: "feat(angular): atualiza projeto para o Angular 22",
    },
  ],
  security: [
    {
      label: "PR #2440",
      href: `${repoUrl}/pull/2440`,
      title:
        "fix(storage): sobrescreve dependência vulnerável @babel/runtime",
    },
    {
      label: "PR #2467",
      href: `${repoUrl}/pull/2467`,
      title: "fix(security): corrige dependências com vulnerabilidades reportadas",
    },
    {
      label: "PR #2604",
      href: `${repoUrl}/pull/2604`,
      title: "build(ci): sanitiza variáveis para evitar injeção no payload JSON",
    },
    {
      label: "PR #3010",
      href: `${repoUrl}/pull/3010`,
      title: "build(ci): corrige injeção de script no workflow de notificação",
    },
  ],
};

const v22Releases = [
  { tag: "22.0.0-next.0", label: "next.0 · 9 out" },
  { tag: "22.0.0-rc.0", label: "rc.0 · 28 out" },
  { tag: "22.0.0-rc.1", label: "rc.1 · 11 nov" },
  { tag: "22.0.0", label: "22.0.0 · 26 nov" },
];

const a11yFlow = [
  {
    label: "Antes",
    steps: [
      "Nível de acessibilidade alterado",
      "Tamanhos continuam os antigos",
      "Recarregar a página",
    ],
    active: false,
  },
  {
    label: "Agora",
    steps: [
      "Nível de acessibilidade alterado",
      "Evento do próprio navegador",
      "Cada componente recalcula o tamanho",
    ],
    active: true,
  },
];

function DetailNav() {
  return (
    <nav
      aria-label="Navegação das contribuições no PO UI"
      className="sticky top-0 z-50 w-full border-b border-gray-200/80 bg-background/85 backdrop-blur"
    >
      <div className="container max-w-5xl mx-auto flex h-16 items-center justify-between gap-4">
        <a
          href="/"
          className="text-lg font-bold tracking-tight text-slate-950"
        >
          Luiz Gustavo
        </a>

        <div className="flex items-center gap-5 lg:gap-6">
          <ul className="hidden items-center gap-5 lg:flex xl:gap-6">
            {anchors.map((anchor) => (
              <li key={anchor.href}>
                <a
                  href={anchor.href}
                  className="text-sm font-medium text-gray-600 transition-colors hover:text-slate-950"
                >
                  {anchor.label}
                </a>
              </li>
            ))}
          </ul>
          <Button asChild variant="outline" size="sm">
            <a href="/">
              <ArrowLeft aria-hidden="true" />
              Portfólio
            </a>
          </Button>
        </div>
      </div>
    </nav>
  );
}

type SectionIntroProps = {
  eyebrow: string;
  titleId: string;
  title: string;
  lead: string;
};

function SectionIntro({ eyebrow, titleId, title, lead }: SectionIntroProps) {
  return (
    <div className="max-w-3xl">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-800">
        {eyebrow}
      </p>
      <h2
        id={titleId}
        className="mt-3 text-balance text-3xl font-bold tracking-tight text-slate-950 md:text-4xl"
      >
        {title}
      </h2>
      <p className="mt-4 text-base leading-relaxed text-gray-600 md:text-lg">
        {lead}
      </p>
    </div>
  );
}

type InfoCardProps = {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
};

function InfoCard({ icon: Icon, title, children }: InfoCardProps) {
  return (
    <article className="rounded-2xl border bg-card p-5 shadow-sm">
      <div className="flex items-center gap-2.5 text-cyan-800">
        <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
        <h3 className="text-base font-semibold tracking-tight text-slate-950">
          {title}
        </h3>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-gray-600">{children}</p>
    </article>
  );
}

function SourceNote({
  items,
  className = "",
}: {
  items: SourceRef[];
  className?: string;
}) {
  return (
    <p
      className={`flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs leading-relaxed text-gray-500 ${className}`}
    >
      <span className="font-medium text-gray-600">No GitHub:</span>
      {items.map((item) => (
        <a
          key={item.href}
          href={item.href}
          title={item.title}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-medium text-cyan-800 underline decoration-cyan-700/30 underline-offset-4 transition-colors hover:decoration-cyan-700"
        >
          {item.label}
          <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
        </a>
      ))}
    </p>
  );
}

export function PoUiDetail() {
  // Garante o salto para a âncora do endereço mesmo quando o navegador tenta
  // rolar antes de o React montar a página.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const frame = requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ block: "start" });
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-slate-950 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Pular para o conteúdo
      </a>

      <DetailNav />

      <main id="conteudo">
        <header className="bg-slate-950 text-white">
          <div className="container max-w-5xl mx-auto pb-14 pt-12 md:pb-20 md:pt-20">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
              Contribuições no PO UI
            </p>
            <h1 className="mt-4 max-w-3xl text-balance text-4xl font-bold tracking-tight md:text-6xl">
              Por dentro do PO UI
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg">
              O PO UI é a biblioteca open source de componentes Angular da
              TOTVS. Construí o po-timepicker do zero, levei o projeto ao
              Angular 22 e implementei melhorias no portal, no tema e na
              acessibilidade. Aqui está o que mudou, tela a tela.
            </p>

            <ul
              aria-label="Resumo das contribuições no PO UI"
              className="mt-8 flex flex-wrap gap-2.5 text-sm text-slate-200"
            >
              {facts.map((fact) => (
                <li
                  key={fact}
                  className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5"
                >
                  {fact}
                </li>
              ))}
            </ul>

            <nav
              aria-label="Ir para uma entrega"
              className="mt-10 flex flex-wrap gap-3"
            >
              {anchors.map((anchor) => (
                <a
                  key={anchor.href}
                  href={anchor.href}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-white transition-colors hover:border-cyan-400/60 hover:bg-white/[0.06] hover:text-cyan-200 focus-visible:outline-cyan-300"
                >
                  {anchor.label}
                  <ArrowDown
                    className="h-3.5 w-3.5 text-cyan-400"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </nav>
          </div>
        </header>

        <section
          aria-labelledby="resumo-title"
          className="container max-w-5xl mx-auto pt-10 md:pt-14"
        >
          <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5 md:p-6">
            <h2
              id="resumo-title"
              className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-800"
            >
              Resumo em 30 segundos
            </h2>
            <ul className="mt-4 grid gap-3 md:grid-cols-3">
              <li className="rounded-xl border border-gray-200 bg-white p-4 text-sm leading-relaxed text-gray-700">
                <span className="font-semibold text-slate-950">
                  po-timepicker do zero.
                </span>{" "}
                Dois componentes, oito exemplos e testes; entrou na v21.9.0.
              </li>
              <li className="rounded-xl border border-gray-200 bg-white p-4 text-sm leading-relaxed text-gray-700">
                <span className="font-semibold text-slate-950">
                  Acessibilidade sem recarregar.
                </span>{" "}
                O tamanho acompanha os níveis AA e AAA em 61 pastas de
                componentes e subcomponentes, na hora.
              </li>
              <li className="rounded-xl border border-gray-200 bg-white p-4 text-sm leading-relaxed text-gray-700">
                <span className="font-semibold text-slate-950">
                  Angular 22 e portal.
                </span>{" "}
                Previews ao vivo, busca global, tema Evo retrocompatível e 20
                versões publicadas entre 2025 e 2026.
              </li>
            </ul>
          </div>
        </section>

        <section
          id="timepicker"
          aria-labelledby="timepicker-title"
          className="container max-w-5xl mx-auto pb-14 pt-10 md:pb-20 md:pt-14"
        >
          <SectionIntro
            eyebrow="01 · Para quem usa"
            titleId="timepicker-title"
            title="Um campo de horário construído do zero"
            lead="Implementei o po-timepicker seguindo o AnimaliaDS: campo de horário com seletor em colunas, navegação por teclado e leitor de tela."
          />

          <figure className="mt-8">
            <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
              <img
                src={timepickerShot}
                alt="Exemplo do portal do PO UI com o campo PO Timepicker preenchido com 09:30 e o seletor aberto nas colunas de hora e minuto"
                width={1440}
                height={1000}
                loading="lazy"
                decoding="async"
                className="h-auto w-full"
              />
            </div>
            <figcaption className="mt-3 flex flex-col gap-2 text-sm leading-relaxed text-gray-500 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
              <span>
                O campo preenchido e o seletor aberto: hora e minuto ficam lado
                a lado, com o valor escolhido em destaque.
              </span>
              <a
                href="https://po-ui.io/documentation/po-timepicker?view=web"
                target="_blank"
                rel="noopener noreferrer"
                className={`${externalLinkClass} shrink-0`}
              >
                Ver exemplo ao vivo
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </figcaption>
          </figure>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <InfoCard icon={Keyboard} title="Teclado e leitor de tela">
              Dá para preencher e escolher o horário só pelo teclado; o leitor
              de tela anuncia cada coluna e o valor selecionado.
            </InfoCard>
            <InfoCard icon={Clock} title="12h, 24h e segundos">
              Formatos de 12 e 24 horas, segundos opcionais, intervalos
              configuráveis e limites de horário mínimo e máximo.
            </InfoCard>
            <InfoCard icon={Layers} title="Pronto para formulários">
              Funciona com os formulários do Angular, valida o intervalo e entra
              até no formulário dinâmico do PO UI.
            </InfoCard>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-gray-500">
            Entrou na versão 21.9.0, em abril de 2026, com testes unitários e
            oito exemplos no portal.
          </p>
          <SourceNote items={sourceRefs.timepicker} className="mt-3" />
        </section>

        <section
          id="acessibilidade"
          aria-labelledby="acessibilidade-title"
          className="border-t border-gray-100"
        >
          <div className="container max-w-5xl mx-auto py-14 md:py-20">
            <SectionIntro
              eyebrow="02 · Para toda a biblioteca"
              titleId="acessibilidade-title"
              title="Acessibilidade que muda a biblioteca inteira"
              lead="Antes, trocar o nível de acessibilidade só mudava o tamanho dos componentes depois de recarregar a página. Agora, a biblioteca acompanha a mudança na hora, sem recarregar."
            />

            <div className="mt-8 space-y-3">
              {a11yFlow.map((row) => (
                <div
                  key={row.label}
                  className={`flex flex-col gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center sm:gap-4 md:p-5 ${
                    row.active
                      ? "border-cyan-700/20 bg-cyan-50/60"
                      : "border-gray-200 bg-gray-50/70"
                  }`}
                >
                  <span
                    className={`inline-flex w-fit shrink-0 items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] ${
                      row.active
                        ? "bg-cyan-800 text-white"
                        : "bg-gray-200 text-gray-600"
                    }`}
                  >
                    {row.label}
                  </span>
                  <ol className="flex flex-1 flex-col gap-2 text-sm leading-snug sm:flex-row sm:items-stretch sm:gap-2">
                    {row.steps.map((step, index) => (
                      <li
                        key={step}
                        className="flex items-center gap-2 sm:flex-1"
                      >
                        <span
                          className={`flex flex-1 self-stretch items-center rounded-lg border px-3 py-2 ${
                            row.active
                              ? "border-cyan-700/15 bg-white text-slate-800"
                              : "border-gray-200 bg-white/80 text-gray-600"
                          }`}
                        >
                          {step}
                        </span>
                        {index < row.steps.length - 1 && (
                          <ArrowRight
                            className={`hidden h-4 w-4 shrink-0 sm:block ${
                              row.active ? "text-cyan-700" : "text-gray-400"
                            }`}
                            aria-hidden="true"
                          />
                        )}
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 sm:gap-6">
              <figure>
                <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
                  <img
                    src={a11yAaa}
                    alt="Formulário de horário comercial no portal do PO UI no nível de acessibilidade AAA, com campos de horário mais altos e espaçados"
                    width={1150}
                    height={460}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full"
                  />
                </div>
                <figcaption className="mt-3 text-sm leading-relaxed text-gray-500">
                  <span className="font-medium text-slate-950">
                    AAA · Espaçoso.
                  </span>{" "}
                  Campo de 44 px de altura.
                </figcaption>
              </figure>

              <figure>
                <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
                  <img
                    src={a11yAa}
                    alt="O mesmo formulário de horário comercial no nível de acessibilidade AA, com os campos mais baixos e compactos"
                    width={1150}
                    height={460}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full"
                  />
                </div>
                <figcaption className="mt-3 text-sm leading-relaxed text-gray-500">
                  <span className="font-medium text-slate-950">
                    AA · Compacto.
                  </span>{" "}
                  O mesmo campo cai para 32 px de altura.
                </figcaption>
              </figure>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <InfoCard icon={Clock} title="Sem recarregar">
                Ao mudar o nível de acessibilidade, o tema dispara o evento{" "}
                <code className="rounded bg-gray-100 px-1 py-0.5 font-mono text-[0.95em] text-slate-800">
                  PoUiThemeChange
                </code>{" "}
                na janela com{" "}
                <code className="rounded bg-gray-100 px-1 py-0.5 font-mono text-[0.95em] text-slate-800">
                  CustomEvent
                </code>, da API do navegador. Cada componente escuta e
                recalcula o próprio tamanho na hora.
              </InfoCard>
              <InfoCard icon={Layers} title="Um atributo no lugar de classes">
                O tamanho de cada componente agora vive no atributo{" "}
                <code className="rounded bg-gray-100 px-1 py-0.5 font-mono text-[0.95em] text-slate-800">
                  p-size
                </code>, e o CSS lê esse atributo. As classes e exceções que
                duplicavam regras para AA e AAA saíram.
              </InfoCard>
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <figure className="rounded-2xl border border-gray-200 bg-gray-50/70 p-4 md:p-5">
                <figcaption className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-500">
                  Antes · classes por nível
                </figcaption>
                <pre className="mt-3 overflow-x-auto font-mono text-xs leading-relaxed text-gray-600">
                  <code>{`.po-button,
[data-a11y='AAA'] .po-button-aa { ... }

.po-button-aa { ... }`}</code>
                </pre>
              </figure>
              <figure className="rounded-2xl border border-cyan-700/20 bg-cyan-50/50 p-4 md:p-5">
                <figcaption className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-800">
                  Agora · atributo de tamanho
                </figcaption>
                <pre className="mt-3 overflow-x-auto font-mono text-xs leading-relaxed text-slate-700">
                  <code>{`.po-button { ... }

po-button[p-size='small'] .po-button { ... }`}</code>
                </pre>
              </figure>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-gray-500">
              A mudança alcançou 61 pastas de componentes e subcomponentes da
              biblioteca, em 139 arquivos alterados, e entrou na versão 21.6.0,
              em março de 2026. No po-style, a refatoração de estilos removeu
              497 linhas e somou 235.
            </p>
            <SourceNote items={sourceRefs.accessibility} className="mt-3" />
          </div>
        </section>

        <section
          id="previews"
          aria-labelledby="previews-title"
          className="border-t border-gray-100"
        >
          <div className="container max-w-5xl mx-auto py-14 md:py-20">
            <SectionIntro
              eyebrow="03 · Para quem avalia"
              titleId="previews-title"
              title="O componente aparece funcionando"
              lead="A lista de componentes virou uma vitrine: cada cartão roda um exemplo real, sem precisar abrir a página de documentação."
            />

            <p className="mt-6 max-w-3xl rounded-xl border border-cyan-700/15 bg-cyan-50/50 px-4 py-3 text-sm leading-relaxed text-gray-700">
              A ideia do preview já existia; a pesquisa de melhoria do portal
              confirmou que não ver o que cada componente faz era uma dor do
              usuário. A busca global veio do mesmo pedido de encontrar
              informações com mais rapidez.
            </p>

            <div className="mt-8 grid gap-5 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-start">
              <figure>
                <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
                  <img
                    src={componentsGrid}
                    alt="Página de componentes do portal do PO UI em modo grade, com exemplos ao vivo de botões, grupo de botões, menu suspenso e link"
                    width={1440}
                    height={1000}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full"
                  />
                </div>
                <figcaption className="mt-3 text-sm leading-relaxed text-gray-500">
                  <span className="font-medium text-slate-950">Grade.</span>{" "}
                  Botões, grupo de botões, menu suspenso e link funcionando de
                  verdade.
                </figcaption>
              </figure>

              <figure>
                <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
                  <img
                    src={componentsList}
                    alt="A mesma página de componentes do portal do PO UI no modo lista, com linhas compactas para Button, Button Group, Dropdown e Link"
                    width={1440}
                    height={1000}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full"
                  />
                </div>
                <figcaption className="mt-3 text-sm leading-relaxed text-gray-500">
                  <span className="font-medium text-slate-950">Lista.</span> A
                  mesma página no modo compacto, para quem já sabe o que
                  procura.
                </figcaption>
              </figure>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <InfoCard icon={LayoutGrid} title="Grade ou lista">
                A grade mostra o componente em ação; a lista deixa a leitura
                mais rápida. A escolha fica salva no navegador.
              </InfoCard>
              <InfoCard icon={Gauge} title="Carrega sob demanda">
                Cada exemplo só é montado quando aparece na tela, com um espaço
                reservado enquanto chega. A página segue leve.
              </InfoCard>
              <InfoCard icon={Lightbulb} title="Por que importa">
                Dá para entender o que a biblioteca entrega em segundos, sem
                abrir página por página.
              </InfoCard>
            </div>
            <SourceNote items={sourceRefs.previews} className="mt-5" />
          </div>
        </section>

        <section
          id="busca"
          aria-labelledby="busca-title"
          className="border-t border-gray-100"
        >
          <div className="container max-w-5xl mx-auto py-14 md:py-20">
            <SectionIntro
              eyebrow="04 · Para quem procura"
              titleId="busca-title"
              title="Achar o que precisa sem caçar no menu"
              lead="Ctrl+K (ou Cmd+K no Mac) abre uma busca única por todo o portal. O menu também foi reorganizado por categorias, como Ações, Formulário e Seleção."
            />

            <figure className="mt-8 rounded-2xl border border-gray-200/80 bg-gray-50/80 p-4 md:p-8">
              <div className="mx-auto max-w-2xl overflow-hidden rounded-xl border bg-white shadow-sm">
                <img
                  src={searchShot}
                  alt="Janela “Buscar no portal” com o termo button: resultados PoButton, PoButtonGroup e PoButtonKind, com filtro por tipos"
                  width={860}
                  height={776}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full"
                />
              </div>
              <figcaption className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-gray-500">
                A busca aberta com o termo “button”: componentes, propriedades,
                eventos e guias aparecem juntos, com filtro por tipo.
              </figcaption>
            </figure>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <InfoCard icon={Keyboard} title="Ctrl+K abre a busca">
                O atalho abre a busca direto do teclado; o campo no topo do
                portal faz o mesmo.
              </InfoCard>
              <InfoCard icon={Copy} title="Filtro por tipo e link direto">
                Dá para filtrar os resultados, abrir o item certo e copiar o
                link para compartilhar.
              </InfoCard>
              <InfoCard icon={Lightbulb} title="Por que importa">
                Em vez de caçar no menu, a pessoa digita o que precisa e chega
                direto ao componente, à propriedade ou ao guia certo.
              </InfoCard>
            </div>
            <SourceNote items={sourceRefs.search} className="mt-5" />
          </div>
        </section>

        <section
          id="tema"
          aria-labelledby="tema-title"
          className="border-t border-gray-100"
        >
          <div className="container max-w-5xl mx-auto py-14 md:py-20">
            <SectionIntro
              eyebrow="05 · Para quem já usa"
              titleId="tema-title"
              title="Um tema novo sem quebrar o que existe"
              lead="O Evo renova cores e identidade visual e passa a valer por padrão assim que a biblioteca é atualizada, sem exigir mudança de código."
            />

            <figure className="mt-8">
              <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
                <img
                  src={homeShot}
                  alt="Home do portal do PO UI com o tema Evo: fundo azul-escuro, título “Menos repetição. Mais aplicação.”, botões rosa e índigo e cartões de componentes"
                  width={1440}
                  height={1000}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full"
                />
              </div>
              <figcaption className="mt-3 text-sm leading-relaxed text-gray-500">
                A home do portal com o tema Evo: fundo azul-escuro, botões em
                rosa e índigo e a vitrine de componentes ao fundo.
              </figcaption>
              <ul
                aria-label="Amostras de cor do portal com o tema Evo"
                className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs text-gray-500"
              >
                <li className="font-medium text-gray-600">
                  Cores do tema Evo:
                </li>
                {evoColors.map((color) => (
                  <li key={color} className="inline-flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="h-4 w-4 rounded-full border border-black/10"
                      style={{ backgroundColor: color }}
                    />
                    <code className="font-mono">{color}</code>
                  </li>
                ))}
              </ul>
            </figure>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <InfoCard icon={Palette} title="Novo padrão">
                Quem atualiza a biblioteca já recebe o Evo como tema padrão,
                sem precisar mudar o código.
              </InfoCard>
              <InfoCard icon={ShieldCheck} title="Retrocompatível">
                O tema anterior segue disponível como opção legada. Pelo
                comando de atualização do Angular, a migração automática é
                opcional.
              </InfoCard>
              <InfoCard icon={GitBranch} title="Remoção prevista para a v24">
                A remoção do tema legado está prevista para a v24, dando tempo
                para os times se adaptarem.
              </InfoCard>
            </div>
            <SourceNote items={sourceRefs.theme} className="mt-5" />
          </div>
        </section>

        <section
          id="bastidores"
          aria-labelledby="bastidores-title"
          className="border-t border-gray-100"
        >
          <div className="container max-w-5xl mx-auto py-12 md:py-16">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-800">
              06 · Por trás das telas
            </p>
            <h2
              id="bastidores-title"
              className="mt-3 text-balance text-2xl font-bold tracking-tight text-slate-950 md:text-3xl"
            >
              O que sustenta cada entrega
            </h2>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <article className="rounded-2xl border bg-card p-5 shadow-sm">
                <div className="flex items-center gap-2.5 text-cyan-800">
                  <Rocket className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <h3 className="text-base font-semibold tracking-tight text-slate-950">
                    Releases da v22
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  Publiquei os pacotes da biblioteca em 20 versões entre 2025 e
                  2026. A v22 teve prévia, duas candidatas e versão estável em
                  2026:
                </p>
                <ol className="mt-3 flex flex-wrap gap-1.5 text-xs font-medium text-slate-700">
                  {v22Releases.map((release) => (
                    <li key={release.tag}>
                      <a
                        href={`${repoUrl}/releases/tag/v${release.tag}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={`Tag v${release.tag} no GitHub`}
                        className={`inline-block rounded-md border px-2 py-1 transition-colors hover:border-cyan-700/40 hover:text-cyan-900 ${
                          release.tag === "22.0.0"
                            ? "border-cyan-700/20 bg-cyan-50 text-cyan-900"
                            : "border-gray-200 bg-gray-50"
                        }`}
                      >
                        {release.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </article>

              <article className="rounded-2xl border bg-card p-5 shadow-sm">
                <div className="flex items-center gap-2.5 text-cyan-800">
                  <Layers className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <h3 className="text-base font-semibold tracking-tight text-slate-950">
                    Angular 22
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  Atualizei a biblioteca inteira para o Angular 22 e incluí as
                  migrações automáticas de ng update para os pacotes ui e sync.
                </p>
                <SourceNote items={sourceRefs.angular} className="mt-3" />
              </article>

              <article className="rounded-2xl border bg-card p-5 shadow-sm">
                <div className="flex items-center gap-2.5 text-cyan-800">
                  <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <h3 className="text-base font-semibold tracking-tight text-slate-950">
                    Segurança e CI
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  Corrigi vulnerabilidades em dependências e reforcei os
                  workflows do GitHub Actions contra injeção de script, com
                  permissões mínimas.
                </p>
                <SourceNote items={sourceRefs.security} className="mt-3" />
              </article>
            </div>
          </div>
        </section>

        <div className="container max-w-5xl mx-auto border-t border-gray-100 py-8">
          <p className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-gray-600">
            <span className="font-medium text-slate-950">Fontes públicas:</span>
            <a
              href="https://po-ui.io/"
              target="_blank"
              rel="noopener noreferrer"
              className={externalLinkClass}
            >
              po-ui.io
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={`${repoUrl}/commits/22.x.x/?author=luiz-s-vasconcellos`}
              target="_blank"
              rel="noopener noreferrer"
              className={externalLinkClass}
            >
              meus commits na 22.x.x
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={`${repoUrl}/pulls?q=is%3Apr+author%3Aluiz-s-vasconcellos`}
              target="_blank"
              rel="noopener noreferrer"
              className={externalLinkClass}
            >
              meus PRs no PO UI
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </p>
        </div>

        <section
          id="contato"
          aria-labelledby="contato-title"
          className="container max-w-5xl mx-auto pb-14 md:pb-20"
        >
          <div className="rounded-2xl bg-slate-950 px-6 py-10 text-white md:px-12 md:py-14">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
              Contato
            </p>
            <h2
              id="contato-title"
              className="mt-3 text-3xl font-bold tracking-tight md:text-4xl"
            >
              Quer conversar sobre isso?
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg">
              Posso contar mais sobre as decisões por trás de cada entrega e
              sobre o dia a dia no PO UI.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                asChild
                size="lg"
                className="bg-white text-slate-950 hover:bg-gray-100"
              >
                <a href="mailto:luiz.s.vasconcellos@gmail.com">
                  <Mail aria-hidden="true" />
                  Fale comigo
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
              >
                <a
                  href="/curriculo-luiz-gustavo.pdf"
                  download="Curriculo-Luiz-Gustavo.pdf"
                >
                  <FileDown aria-hidden="true" />
                  Baixar currículo
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
              >
                <a href="/">
                  Voltar ao portfólio
                  <ArrowRight aria-hidden="true" />
                </a>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-gray-200/80">
        <div className="container max-w-5xl mx-auto flex flex-col gap-4 py-8 text-sm text-gray-500 md:flex-row md:items-start md:justify-between">
          <div className="space-y-1">
            <p>
              © {new Date().getFullYear()} Luiz Gustavo · Engenheiro de
              Plataforma e Developer Experience
            </p>
            <p className="text-xs leading-relaxed">
              Capturas do portal público po-ui.io, feitas em dezembro de 2026.
              O PO UI é um projeto open source da TOTVS.
            </p>
          </div>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <li>
              <a href="/" className="transition-colors hover:text-slate-950">
                Portfólio
              </a>
            </li>
            <li>
              <a
                href="/#projects"
                className="transition-colors hover:text-slate-950"
              >
                Projetos
              </a>
            </li>
            <li>
              <a
                href="/#contact"
                className="transition-colors hover:text-slate-950"
              >
                Contato
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/luiz-gustavo-da-silva-vasconcellos/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-slate-950"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href="https://github.com/iamtheluiz"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-slate-950"
              >
                GitHub
              </a>
            </li>
          </ul>
        </div>
      </footer>
    </>
  );
}
