import {
  ArrowDown,
  ArrowRight,
  ExternalLink,
  GitBranch,
  Layers,
  LayoutGrid,
  Palette,
  Search,
} from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const steps = [
  {
    number: "01",
    stage: "Base",
    icon: Layers,
    title: "Angular 22",
    description:
      "Dependências, build, testes e migrações automáticas atualizados para o Angular 22.",
  },
  {
    number: "02",
    stage: "Tema",
    icon: Palette,
    title: "Tema Evo",
    description:
      "Novo esquema de cores como padrão, com o tema anterior disponível como opção legada.",
  },
  {
    number: "03",
    stage: "Preview",
    icon: LayoutGrid,
    title: "Previews ao vivo",
    description:
      "Grade de componentes com exemplos reais rodando, carregados só quando aparecem na tela.",
  },
  {
    number: "04",
    stage: "Busca",
    icon: Search,
    title: "Busca global",
    description:
      "Ctrl+K para achar componentes, propriedades, eventos e guias, com links diretos.",
  },
];

const features = [
  {
    icon: LayoutGrid,
    audience: "Para quem consome",
    title: "Preview de componentes",
    what: "A lista de componentes ganhou uma visão em grade com exemplos reais e ao vivo. Dá para alternar entre grade e lista, e a preferência fica salva no navegador. Os exemplos só são carregados quando aparecem na tela, com um espaço reservado enquanto chegam, para a página seguir leve.",
    why: "A documentação deixa de ser só texto e passa a mostrar o componente funcionando. Quem avalia a biblioteca entende em segundos o que ela entrega, sem abrir página por página.",
  },
  {
    icon: Search,
    audience: "Para quem procura",
    title: "Busca global",
    what: "Uma busca aberta com Ctrl+K (ou Cmd+K no Mac) que percorre componentes, propriedades, eventos e guias. Tem filtro por tipo, atalhos diretos e opção de copiar o link do resultado. O menu também foi reorganizado por categorias.",
    why: "Em vez de caçar no menu, a pessoa digita o que precisa e chega direto ao componente, à propriedade ou ao guia certo.",
  },
  {
    icon: Palette,
    audience: "Para quem já usa",
    title: "Tema Evo, sem quebrar o antigo",
    what: "O tema Evo renova cores e identidade visual e passa a valer por padrão assim que a biblioteca é atualizada, sem exigir mudança de código. Quem precisa de mais tempo pode continuar no tema anterior: ele segue disponível como opção legada, e o comando de atualização do Angular oferece uma migração automática opcional. A remoção do legado está prevista para a v24.",
    why: "A identidade nova chega sem obrigar as aplicações existentes a migrar tudo de uma vez.",
  },
];

export function PoUiCase() {
  return (
    <section
      id="po-ui"
      aria-labelledby="po-ui-title"
      className="container max-w-5xl mx-auto border-t border-gray-100 py-14 md:py-20"
    >
      <SectionHeading
        id="po-ui-title"
        title="O que eu construí no PO UI"
        description="Entregas reais na biblioteca open source de componentes Angular da TOTVS, explicadas sem jargão."
      />

      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-start">
        <p className="max-w-3xl text-[15px] leading-relaxed text-gray-600 md:text-base">
          O PO UI é a biblioteca open source de componentes Angular da TOTVS.
          No ciclo da versão 22, atualizei o projeto para o Angular 22 e
          implementei melhorias no portal e no tema. Abaixo estão as entregas
          que mais mudam a experiência de quem usa e de quem avalia a
          biblioteca.
        </p>
        <div className="rounded-2xl border border-gray-200/80 bg-gray-50/70 p-5 text-sm leading-relaxed text-gray-700 md:p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-800">
            Ficha da entrega
          </p>
          <dl className="mt-3 space-y-2">
            <div>
              <dt className="inline font-semibold text-slate-950">
                Projeto:{" "}
              </dt>
              <dd className="inline">PO UI (TOTVS)</dd>
            </div>
            <div>
              <dt className="inline font-semibold text-slate-950">
                Minha atuação:{" "}
              </dt>
              <dd className="inline">
                atualização para o Angular 22, portal e tema Evo
              </dd>
            </div>
            <div>
              <dt className="inline font-semibold text-slate-950">
                Release:{" "}
              </dt>
              <dd className="inline">v22.0.0, novembro de 2026</dd>
            </div>
          </dl>
        </div>
      </div>

      <figure className="mt-8 rounded-2xl bg-slate-950 p-5 text-white md:p-8">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
              Mapa da versão 22
            </p>
            <h3 className="mt-2 text-xl font-semibold tracking-tight md:text-2xl">
              O que entrou na v22
            </h3>
          </div>
          <p className="text-sm text-slate-400">Quatro entregas, um ciclo</p>
        </div>

        <ol className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <li key={step.number} className="relative flex">
                <div className="flex w-full flex-col rounded-xl border border-white/10 bg-white/[0.04] p-4 md:p-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-cyan-400">
                      {step.number} · {step.stage}
                    </span>
                    <Icon
                      className="h-5 w-5 shrink-0 text-slate-300"
                      aria-hidden="true"
                    />
                  </div>
                  <h4 className="mt-3 text-base font-semibold tracking-tight text-white">
                    {step.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {step.description}
                  </p>
                </div>
                {index < steps.length - 1 && (
                  <>
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-6 left-1/2 flex h-4 -translate-x-1/2 items-center justify-center text-cyan-400 lg:hidden"
                    >
                      <ArrowDown className="h-4 w-4" />
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute -right-[30px] top-1/2 z-10 hidden h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-slate-950 text-cyan-400 lg:flex"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </>
                )}
              </li>
            );
          })}
        </ol>

        <figcaption className="mt-7 flex items-start gap-2.5 border-t border-white/10 pt-5 text-sm leading-relaxed text-slate-300">
          <GitBranch
            className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400"
            aria-hidden="true"
          />
          <span>
            A v22.0.0 foi publicada em novembro de 2026: base atualizada,
            identidade nova e um portal mais fácil de explorar, sem quebrar
            quem já usa a biblioteca.
          </span>
        </figcaption>
      </figure>

      <div className="mt-10">
        <h3 className="text-xl font-semibold tracking-tight text-slate-950 md:text-2xl">
          Três entregas em poucas palavras
        </h3>
        <div className="mt-5 grid gap-4 md:grid-cols-3 md:gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <article
                key={feature.title}
                className="flex h-full flex-col rounded-2xl border bg-card p-5 shadow-sm md:p-6"
              >
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-cyan-800">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {feature.audience}
                </span>
                <h4 className="mt-3 text-lg font-semibold leading-snug tracking-tight text-slate-950">
                  {feature.title}
                </h4>
                <p className="mt-3 text-[15px] leading-relaxed text-gray-600">
                  {feature.what}
                </p>
                <div className="mt-auto pt-4">
                  <p className="border-t border-gray-100 pt-3 text-sm leading-relaxed text-gray-700">
                    <strong className="font-semibold text-slate-950">
                      Por que importa:{" "}
                    </strong>
                    {feature.why}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
        <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-gray-600">
          <span>Fontes públicas:</span>
          <a
            href="https://po-ui.io/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-cyan-800 underline decoration-cyan-700/30 underline-offset-4 transition-colors hover:decoration-cyan-700"
          >
            po-ui.io
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href="https://github.com/po-ui/po-angular/tree/22.x.x"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-cyan-800 underline decoration-cyan-700/30 underline-offset-4 transition-colors hover:decoration-cyan-700"
          >
            histórico da versão 22 no GitHub
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </p>
      </div>
    </section>
  );
}
