import { ArrowDown, Github } from "lucide-react";
import {
  periodLabel,
  tenureLabel,
  type YearMonth,
} from "../lib/tenure";
import { SectionHeading } from "./SectionHeading";

type Role = {
  title: string;
  start: YearMonth;
  end?: YearMonth;
  summary?: string;
  bullets: string[];
  tools?: string;
};

type Experience = {
  company: string;
  companyHref: string;
  companyAriaLabel: string;
  roles: Role[];
  link?: {
    href: string;
    label: string;
    ariaLabel: string;
  };
};

const experiences: Experience[] = [
  {
    company: "TOTVS",
    companyHref: "https://www.totvs.com/",
    companyAriaLabel: "Site da TOTVS",
    link: {
      href: "https://github.com/luiz-s-vasconcellos",
      label: "GitHub TOTVS",
      ariaLabel: "GitHub TOTVS de Luiz Gustavo",
    },
    roles: [
      {
        title: "Analista de Frontend",
        start: { year: 2025, month: 3 },
        summary:
          "Desenvolvo e evoluo o PO UI, biblioteca de componentes Angular open source da TOTVS usada por aplicações corporativas. Atuo da API pública e documentação à compatibilidade e ao versionamento semântico.",
        bullets: [
          "Levei o projeto ao Angular 22 e entreguei no portal previews ao vivo, busca global e o novo tema padrão Evo, retrocompatível. A ideia do preview já existia e foi confirmada como dor do usuário em pesquisa de melhoria do portal.",
          "Implementei o po-timepicker do zero e o tamanho automático de componentes por nível de acessibilidade (AA/AAA) em 61 pastas de componentes e subcomponentes, sem recarregar a página.",
          "Publiquei os pacotes da biblioteca em 20 versões entre 2025 e 2026 e atuo na API pública, documentação e revisão de PRs com a comunidade.",
          "Estruturei a estratégia de testes dos componentes (Jasmine/TestBed, fakeAsync, integração, regressão e E2E).",
          "Otimizei a animação do ícone de carregamento, migrando de SVG animado (animateTransform) para keyframe CSS, com menor custo de renderização.",
          "Uso ferramentas de IA no desenvolvimento: GitHub Copilot e Devin (uso anterior na TOTVS), Kiro (atual, na TOTVS) e OpenCode (projetos pessoais).",
        ],
      },
    ],
  },
  {
    company: "Konia Tecnologia",
    companyHref: "https://konia.com.br/",
    companyAriaLabel: "Site da Konia Tecnologia",
    roles: [
      {
        title: "Desenvolvedor Full Stack",
        start: { year: 2023, month: 1 },
        end: { year: 2024, month: 1 },
        bullets: [
          "Desenvolvi SPAs em React e TypeScript e implementei telas para um sistema de entregas a partir de mockups.",
          "Prestei sustentação de aplicativos móveis com React Native e criei processos de CI/CD no Azure DevOps para aplicações React e Angular.",
          "Conduzi a criação de um projeto de análise de documentos com IA usando React, C#/ASP.NET, Azure OpenAI Services e Azure Cognitive Search.",
        ],
      },
      {
        title: "DevOps Consultant",
        start: { year: 2022, month: 3 },
        end: { year: 2023, month: 1 },
        bullets: [
          "Criei o processo de entrega contínua de aplicações, padronizando pipelines em ambientes críticos e em migração.",
          "Desenvolvi extensões para Azure DevOps que automatizaram a criação de work items e a extração de logs de auditoria.",
          "Documentei processos de CI/CD e a adequação de ambientes TFS 2019 para Azure DevOps.",
          "Implementei ferramentas de análise de código para validação da qualidade e segurança dos projetos.",
        ],
        tools: "Ferramentas: Docker, Kubernetes, Azure, SonarQube e Snyk.",
      },
    ],
  },
];

export function Work() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="container max-w-5xl mx-auto border-t border-gray-100 py-14 md:py-20"
    >
      <SectionHeading
        id="experience-title"
        title="Experiência Profissional"
        description="Onde construí plataforma, produtos e pipelines, do código à entrega."
      />

      <div className="border-l border-gray-200 pl-8 md:pl-10">
        {experiences.map((experience, experienceIndex) => (
          <div
            key={experience.company}
            className={
              experienceIndex === experiences.length - 1
                ? "relative"
                : "relative pb-12"
            }
          >
            <span
              aria-hidden="true"
              className="absolute -left-[38px] top-1.5 h-3 w-3 rounded-full bg-cyan-700 ring-4 ring-white md:-left-[46px]"
            />

            <div className="space-y-8">
              {experience.roles.map((role, roleIndex) => (
                <div
                  key={`${experience.company}-${role.title}`}
                  className={
                    roleIndex > 0
                      ? "border-t border-gray-100 pt-8"
                      : undefined
                  }
                >
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <h3 className="text-xl font-semibold tracking-tight text-slate-950">
                      {role.title}
                    </h3>
                    <span aria-hidden="true" className="text-gray-400">
                      ·
                    </span>
                    <a
                      href={experience.companyHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={experience.companyAriaLabel}
                      className="text-xl font-semibold tracking-tight text-cyan-800 underline decoration-cyan-700/30 underline-offset-4 transition-colors hover:decoration-cyan-700"
                    >
                      {experience.company}
                    </a>
                    {!role.end && (
                      <span className="ml-1 inline-flex items-center rounded-full border border-cyan-700/20 bg-cyan-50 px-2.5 py-0.5 text-xs font-medium text-cyan-800">
                        Atual
                      </span>
                    )}
                  </div>

                  <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium text-gray-500">
                    <span>{periodLabel(role.start, role.end)}</span>{" "}
                    <span className="inline-flex items-center rounded-full border border-cyan-700/15 bg-cyan-50/70 px-2.5 py-0.5 text-xs font-medium text-cyan-800">
                      <span className="sr-only">Duração: </span>
                      {tenureLabel(role.start, role.end)}
                    </span>
                  </p>

                  {role.summary && (
                    <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-gray-700 md:text-base">
                      {role.summary}
                    </p>
                  )}

                  <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-gray-600 marker:text-cyan-700/70">
                    {role.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>

                  {role.tools && (
                    <p className="mt-4 text-sm text-gray-500">{role.tools}</p>
                  )}

                  {roleIndex === experience.roles.length - 1 &&
                    experience.company === "TOTVS" && (
                      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
                        {experience.link && (
                          <a
                            href={experience.link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={experience.link.ariaLabel}
                            className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-800 underline decoration-cyan-700/30 underline-offset-4 transition-colors hover:decoration-cyan-700"
                          >
                            <Github className="h-4 w-4" aria-hidden="true" />
                            {experience.link.label}
                          </a>
                        )}
                        <a
                          href="#po-ui"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-800 underline decoration-cyan-700/30 underline-offset-4 transition-colors hover:decoration-cyan-700"
                        >
                          <ArrowDown className="h-4 w-4" aria-hidden="true" />
                          O que eu construí no PO UI
                        </a>
                      </div>
                    )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 flex flex-col gap-1.5 rounded-xl border border-gray-200/80 bg-gray-50/70 p-5 text-sm leading-relaxed text-gray-600 md:flex-row md:gap-4">
        <p className="font-medium text-gray-800 md:w-56 md:shrink-0">
          Janeiro de 2024 a março de 2025
        </p>
        <p>
          Período também dedicado ao projeto autoral Ecos de Hermes e à
          graduação em Gestão da Tecnologia da Informação (UNINTER, 2024 a
          2026).
        </p>
      </div>
    </section>
  );
}
