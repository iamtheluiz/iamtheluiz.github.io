import { ArrowRight, LayoutGrid, Palette, Search, Timer } from "lucide-react";
import previewsCard from "@/assets/po-ui/po-ui-v22-previews-card.webp";
import homeShot from "@/assets/po-ui/po-ui-v22-home.webp";
import searchShot from "@/assets/po-ui/po-ui-v22-search.webp";
import timepickerCard from "@/assets/po-ui/po-ui-timepicker-card.webp";
import { Button } from "./ui/button";
import { SectionHeading } from "./SectionHeading";

const highlights = [
  {
    id: "timepicker",
    title: "Componente do zero",
    text: "Implementei o po-timepicker: campo de horário com seletor em colunas, teclado e leitor de tela.",
    image: timepickerCard,
    imageWidth: 1128,
    imageHeight: 752,
    imageAlt:
      "Exemplo do portal do PO UI com o campo PO Timepicker preenchido com 09:30 e o seletor aberto nas colunas de hora e minuto",
    icon: Timer,
  },
  {
    id: "previews",
    title: "Previews ao vivo",
    text: "Os componentes aparecem funcionando direto na grade ou na lista. A ideia do preview já existia e foi confirmada como dor do usuário em pesquisa de melhoria do portal.",
    image: previewsCard,
    imageWidth: 1158,
    imageHeight: 772,
    imageAlt:
      "Grade de componentes do portal do PO UI com exemplos ao vivo de botões, grupo de botões, menu suspenso e link",
    icon: LayoutGrid,
  },
  {
    id: "busca",
    title: "Busca global",
    text: "Ctrl+K abre uma busca por componentes, propriedades, eventos e guias em todo o portal.",
    image: searchShot,
    imageWidth: 860,
    imageHeight: 776,
    imageAlt:
      "Janela de busca do portal do PO UI com o termo button e resultados de componentes",
    icon: Search,
  },
  {
    id: "tema",
    title: "Tema Evo",
    text: "Uma identidade visual nova como padrão, sem quebrar as aplicações que já usam a biblioteca.",
    image: homeShot,
    imageWidth: 1440,
    imageHeight: 1000,
    imageAlt:
      "Página inicial do portal do PO UI com o tema Evo: fundo azul-escuro, título “Menos repetição. Mais aplicação.” e cartões de componentes",
    icon: Palette,
  },
];

export function PoUiShowcase() {
  return (
    <section
      id="po-ui"
      aria-labelledby="po-ui-title"
      className="container max-w-5xl mx-auto border-t border-gray-100 py-14 md:py-20"
    >
      <SectionHeading
        id="po-ui-title"
        title="O que eu construí no PO UI"
        description="Construí componentes do zero, atualizei o projeto para o Angular 22 e melhorei o portal e o tema. Aqui está o que mudou, em imagens."
      />

      <div className="grid gap-5 md:grid-cols-2 md:gap-6">
        {highlights.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.id}
              href={`/po-ui/#${item.id}`}
              aria-label={`${item.title}: ver como fiz no estudo de caso do PO UI`}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-cyan-700/30 hover:shadow-md"
            >
              <div className="relative aspect-[3/2] overflow-hidden border-b bg-gray-50">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  width={item.imageWidth}
                  height={item.imageHeight}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.015]"
                />
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center gap-2 text-cyan-800">
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <h3 className="text-lg font-semibold tracking-tight text-slate-950">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {item.text}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 pt-1 text-sm font-medium text-cyan-800">
                  Ver como fiz
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </a>
          );
        })}
      </div>

      <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-sm text-gray-500">
          Capturas reais do portal público, feitas em dezembro de 2026.
        </p>
        <Button asChild size="lg">
          <a href="/po-ui/">
            Ver o estudo de caso completo
            <ArrowRight aria-hidden="true" />
          </a>
        </Button>
      </div>
    </section>
  );
}
