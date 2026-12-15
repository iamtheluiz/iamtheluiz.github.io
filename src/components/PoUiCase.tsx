import {
  ArrowDown,
  ArrowRight,
  Component,
  Figma,
  GitPullRequest,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const steps = [
  {
    number: "01",
    stage: "Entrada",
    icon: Figma,
    title: "Handoff e necessidade",
    description:
      "Telas do Figma, consistência visual e acessibilidade são o ponto de partida, não a entrega final.",
  },
  {
    number: "02",
    stage: "Construção",
    icon: Component,
    title: "Componente e API pública",
    description:
      "Em Angular, o componente nasce com API consistente, documentação e versionamento semântico para quem vai consumir.",
  },
  {
    number: "03",
    stage: "Provas",
    icon: ShieldCheck,
    title: "Qualidade em camadas",
    description:
      "Testes unitários, de integração, regressão e E2E, com acessibilidade e consistência visual fazendo parte do critério.",
  },
  {
    number: "04",
    stage: "Evolução",
    icon: GitPullRequest,
    title: "Release e performance",
    description:
      "Revisão de PRs, fluxo de releases e cuidado com renderização, como na migração de animações SVG para keyframes CSS.",
  },
];

const decisions = [
  {
    number: "01",
    title: "API antes do pixel",
    text: "A tela do Figma é o começo. O que fica é uma API consistente, documentada e compatível com quem já usa o componente.",
  },
  {
    number: "02",
    title: "Teste é parte do componente",
    text: "Estruturei a estratégia de testes dos componentes, de unitários com Jasmine, TestBed e fakeAsync à integração, regressão e E2E. Em uma biblioteca usada por várias aplicações, testar não é etapa final: é manter o contrato confiável.",
  },
  {
    number: "03",
    title: "Renderização também é experiência",
    text: "Migrei animações SVG para keyframes CSS para reduzir o custo de renderização e melhorar a fluidez. Performance entra na mesma conversa que acessibilidade e consistência visual.",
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
        title="Como eu trabalho no PO UI"
        description="Do handoff do Figma ao release: o que um componente de biblioteca precisa ter para servir a times que eu nunca vou conhecer."
      />

      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-start">
        <p className="max-w-3xl text-[15px] leading-relaxed text-gray-600 md:text-base">
          O PO UI é a biblioteca open source de componentes Angular da TOTVS.
          Trabalho na camada que outras pessoas usam para construir aplicações
          corporativas: componentes, API pública, documentação, compatibilidade
          e versionamento semântico.
        </p>
        <figure className="rounded-2xl border border-gray-200/80 bg-gray-50/70 p-5 md:p-6">
          <blockquote className="text-[15px] font-medium leading-relaxed text-slate-900 md:text-base">
            “Projetar componentes que precisam funcionar para times que eu
            nunca vou conhecer, sem quebrar contrato.”
          </blockquote>
          <figcaption className="mt-3 text-sm text-gray-500">
            O princípio que guia meu trabalho na biblioteca.
          </figcaption>
        </figure>
      </div>

      <figure className="mt-8 rounded-2xl bg-slate-950 p-5 text-white md:p-8">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
              Mapa do processo
            </p>
            <h3 className="mt-2 text-xl font-semibold tracking-tight md:text-2xl">
              Do handoff ao release
            </h3>
          </div>
          <p className="text-sm text-slate-400">
            Ciclo de vida de um componente
          </p>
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
          <RotateCcw
            className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400"
            aria-hidden="true"
          />
          <span>
            O release não fecha o ciclo: revisão de PRs e feedback da comunidade
            alimentam a próxima versão.
          </span>
        </figcaption>
      </figure>

      <div className="mt-10">
        <h3 className="text-xl font-semibold tracking-tight text-slate-950 md:text-2xl">
          Três decisões que mostram como eu penso
        </h3>
        <div className="mt-5 grid gap-4 md:grid-cols-3 md:gap-6">
          {decisions.map((decision) => (
            <article
              key={decision.number}
              className="flex h-full flex-col rounded-2xl border bg-card p-5 shadow-sm md:p-6"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-800">
                {decision.number}
              </span>
              <h4 className="mt-3 text-lg font-semibold leading-snug tracking-tight text-slate-950">
                {decision.title}
              </h4>
              <p className="mt-3 text-[15px] leading-relaxed text-gray-600">
                {decision.text}
              </p>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm text-gray-600">
          Biblioteca oficial:{" "}
          <a
            href="https://po-ui.io/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-cyan-800 underline decoration-cyan-700/30 underline-offset-4 transition-colors hover:decoration-cyan-700"
          >
            po-ui.io
          </a>
        </p>
      </div>
    </section>
  );
}
