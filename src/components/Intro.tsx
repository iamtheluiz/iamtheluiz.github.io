import {
  Building2,
  FileDown,
  Github,
  Languages,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { Button } from "./ui/button";

const facts = [
  { icon: Building2, label: "TOTVS · PO UI open source" },
  { icon: MapPin, label: "São Paulo · Remoto" },
  {
    icon: Languages,
    label: "Inglês: leitura e escuta, nível C2 (EF SET 72/100)",
  },
];

export function Intro() {
  return (
    <header
      id="home"
      className="container max-w-5xl mx-auto pb-14 pt-12 md:pb-24 md:pt-20"
    >
      <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-16">
        <div className="shrink-0">
          <img
            src="/luiz-gustavo.webp"
            alt="Foto de Luiz Gustavo"
            width={460}
            height={460}
            loading="eager"
            decoding="async"
            {...{ fetchpriority: "high" }}
            className="h-36 w-36 rounded-full object-cover ring-1 ring-gray-200 ring-offset-4 ring-offset-background sm:h-44 sm:w-44 lg:h-60 lg:w-60"
          />
        </div>

        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-800">
            Olá, eu sou
          </p>
          <h1 className="mt-3 font-bold tracking-tight text-slate-950">
            <span className="block text-4xl md:text-5xl">Luiz Gustavo</span>
            <span className="mt-4 block max-w-2xl text-xl font-semibold leading-snug md:text-2xl">
              Engenheiro de Plataforma e Developer Experience{" "}
              |{" "}
              <span className="text-base font-medium leading-relaxed text-gray-500 md:text-lg">
                Design System, Angular e acessibilidade em escala | Qualidade,
                testes e performance
              </span>
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-[15px] font-medium leading-relaxed text-gray-700 md:text-base">
            Atuo no PO UI, a biblioteca open source de componentes Angular da
            TOTVS. Cargo formal: Analista de Frontend (TOTVS, desde mar/2025).
          </p>

          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-gray-600 md:text-base">
            Design system é infraestrutura. Trabalho nessa camada: desenvolvo
            componentes usados por múltiplas aplicações corporativas, do
            handoff do Figma à API pública, passando por testes, acessibilidade
            e custo de renderização.
          </p>

          <ul
            aria-label="Resumo do perfil"
            className="mt-6 flex flex-wrap gap-2"
          >
            {facts.map((fact) => {
              const Icon = fact.icon;
              return (
                <li
                  key={fact.label}
                  className="inline-flex max-w-full items-center gap-2 rounded-2xl border border-gray-200/80 bg-gray-50/70 px-3 py-1.5 text-sm font-medium leading-snug text-gray-700"
                >
                  <Icon
                    className="h-4 w-4 shrink-0 text-cyan-700"
                    aria-hidden="true"
                  />
                  <span>{fact.label}</span>
                </li>
              );
            })}
          </ul>

          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild>
              <a href="mailto:luiz.s.vasconcellos@gmail.com">
                <Mail aria-hidden="true" />
                Fale comigo
              </a>
            </Button>
            <Button asChild variant="outline">
              <a
                href="/curriculo-luiz-gustavo.pdf"
                download="Curriculo-Luiz-Gustavo.pdf"
              >
                <FileDown aria-hidden="true" />
                Baixar currículo
              </a>
            </Button>
            <Button asChild variant="outline">
              <a
                href="https://www.linkedin.com/in/luiz-gustavo-da-silva-vasconcellos/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin aria-hidden="true" />
                LinkedIn
              </a>
            </Button>
            <Button asChild variant="outline">
              <a
                href="https://github.com/iamtheluiz"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github aria-hidden="true" />
                GitHub
              </a>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
