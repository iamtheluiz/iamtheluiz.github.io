import { useEffect, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Bot,
  Brain,
  ChevronDown,
  Database,
  ExternalLink,
  FileDown,
  FileText,
  Film,
  Gauge,
  Layers,
  ListChecks,
  Mail,
  Mic,
  Radio,
  Scissors,
  ShieldCheck,
  Sparkles,
  Target,
  UserCheck,
  Workflow,
  Youtube,
  type LucideIcon,
} from "lucide-react";
import app2024 from "@/assets/ecos/ecos-app-2024.webp";
import appArtigo from "@/assets/ecos/ecos-app-artigo.webp";
import appAtual from "@/assets/ecos/ecos-app-atual.webp";
import appIa from "@/assets/ecos/ecos-app-ia.webp";
import marcaAvatar from "@/assets/ecos/marca-avatar.webp";
import marcaBanner from "@/assets/ecos/marca-banner.webp";
import marcaLogo from "@/assets/ecos/marca-logo-completo.webp";
import pocFrame from "@/assets/ecos/ecos-poc-quadro.webp";
import logo from "@/assets/projects/ecos-de-hermes.webp";
import { AgentFlowSimulation } from "./AgentFlowSimulation";
import { Button } from "./ui/button";

const channelUrl = "https://www.youtube.com/@EventosEmFoco";

const anchors = [
  { href: "#agentes", label: "POC com agentes" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#tecnologias", label: "Tecnologias" },
  { href: "#linha-do-tempo", label: "História" },
  { href: "#avancos", label: "Avanços" },
  { href: "#canal", label: "Canal" },
];

const facts = [
  "Projeto autoral · desde 2024",
  "5 aplicativos e 4 pacotes",
  "Canal Eventos em Foco",
];

const commitYears = [
  { year: "2024", count: 313, pct: 100 },
  { year: "2025", count: 95, pct: 30 },
  { year: "2026*", count: 311, pct: 99 },
];

const phase2Facts = [
  {
    value: "v1.1.0 a v1.3.0",
    label: "três releases entre 1 e 10 de janeiro",
  },
  {
    value: "5 novas fontes",
    label: "novos veículos de notícia no extrator de artigos",
  },
  {
    value: "95 commits",
    label: "em 2025, mesmo com o ritmo menor depois de março",
  },
  {
    value: "RVC, ArticleBot e Instagram",
    label: "novos módulos no mesmo repositório",
  },
];

const pipelineSteps = [
  {
    title: "Pauta e coleta",
    text: "Radar de tópicos, RSS oficial e perfis monitorados apontam temas; sinais públicos de busca, bases abertas e o histórico do canal entram como apoio.",
  },
  {
    title: "Matéria ou vídeo de origem",
    text: "Extração de artigos de fontes reconhecidas ou download de vídeos sociais com yt-dlp e Cobalt.",
  },
  {
    title: "Roteiro e revisão",
    text: "Texto em duas fases (parágrafo corrido e falas), duração-alvo de 30, 60, 90 ou 180 segundos e motor de IA escolhido com fallback.",
  },
  {
    title: "Voz e sincronia",
    text: "Edge-TTS gera a locução, RVC aplica o timbre e o Whisper large-v3-turbo com VAD transcreve e sincroniza as legendas.",
  },
  {
    title: "Imagens, cenas e render",
    text: "Biblioteca em SQLite com busca por embeddings, Remotion nas placas, HyperFrames nas cenas em HTML e CSS e FFmpeg como compositor principal.",
  },
  {
    title: "Capa, tradução e saída",
    text: "Capa com detecção de rosto, tradução com dublagem, audiograma, títulos, descrição, capítulos e arquivo pronto para publicar.",
  },
];

const techLayers = [
  {
    icon: Layers,
    title: "Base",
    text: "Interface, API e serviços no mesmo repositório.",
    items: [
      "Nx (monorepo)",
      "TypeScript",
      "React 18 + Vite",
      "Tailwind + Radix",
      "Express (arquitetura em camadas)",
      "Python FastAPI",
    ],
  },
  {
    icon: Film,
    title: "Vídeo",
    text: "Templates, cenas, composição, render e capas.",
    items: ["Remotion 4", "HyperFrames (HTML e CSS)", "FFmpeg", "Canvas"],
  },
  {
    icon: Mic,
    title: "Voz e transcrição",
    text: "Locução com timbre próprio, transcrição e sincronia.",
    items: [
      "Edge-TTS",
      "RVC",
      "faster-whisper large-v3-turbo",
      "VAD Silero",
    ],
  },
  {
    icon: Brain,
    title: "IA",
    text: "Roteiro, tradução, títulos, cortes, busca de imagens, radar e capa. Orquestra modelos de terceiros e abertos; não treina modelo próprio.",
    items: [
      "Google GenAI (Gemini)",
      "IA embutida do Chrome (Gemini Nano)",
      "Groq",
      "OpenRouter",
      "llama-server local (Qwen 2.5-3B, Llama, LFM3)",
      "Embeddings ONNX multilingual-e5-small",
      "MediaPipe BlazeFace",
    ],
  },
  {
    icon: Database,
    title: "Coleta e dados",
    text: "Extração, downloads, monitoramento, radar e armazenamento local.",
    items: [
      "Puppeteer e CloakBrowser",
      "yt-dlp",
      "Cobalt",
      "API oficial do YouTube",
      "Feeds RSS e sinais de busca",
      "Bases abertas (consulta desligada por padrão)",
      "SQLite e JSON",
    ],
  },
  {
    icon: Bot,
    title: "Agentes (POC de dez/2026)",
    text: "Pauta, dossiê, checagem, roteiro, revisão, mídia, pacote, conferência e publicação assistida.",
    items: [
      "OpenBot (equipe, aprovações e rotinas)",
      "OpenCode (ambiente dos agentes)",
      "Oito skills de vídeo",
      "Scripts em Node e Python",
      "API oficial do YouTube com OAuth",
      "RSS oficial",
    ],
    highlight: true,
  },
];

const advances = [
  {
    icon: Workflow,
    title: "De automação a estúdio",
    text: "Do arquivo da matéria ao vídeo pronto, com preview dentro do app.",
  },
  {
    icon: Sparkles,
    title: "IA sem depender de um só fornecedor",
    text: "A mesma tarefa roda no navegador, na nuvem ou localmente, com controle de custo e privacidade.",
  },
  {
    icon: Gauge,
    title: "Render muito mais rápido",
    text: "2,5x a 6,2x no render social do app e 21 para 69 fps em um caso de artigo, com semelhança (SSIM) de 0,95 a 0,99. Ganhos do app, não da POC.",
  },
  {
    icon: ShieldCheck,
    title: "Confiabilidade de produção",
    text: "Repetição por linha de voz, retomada e registro por etapa: maturidade de produção, não só prova de conceito.",
  },
  {
    icon: Target,
    title: "Decisão editorial guiada por dados",
    text: "Do \"quanto publicar?\" para \"qual pauta, com que fonte e que embalagem?\".",
  },
  {
    icon: Layers,
    title: "Amplitude técnica",
    text: "Frontend, backend, Python, áudio, vídeo, banco local, IA e pesquisa aplicada no mesmo repositório.",
  },
];

type AgentTone = "agent" | "human" | "check" | "publish";

const agentSteps: {
  icon: LucideIcon;
  title: string;
  who: string;
  text: string;
  tone: AgentTone;
}[] = [
  {
    icon: Radio,
    title: "Pauta e monitoramento",
    who: "Verificador de Tendências e Pesquisador de Notícias",
    text: "Monitoramento por RSS oficial de 28 canais ou pedido direto. O Verificador de Tendências sugere e valida pautas; o Pesquisador levanta fontes primárias, links e datas.",
    tone: "agent",
  },
  {
    icon: FileText,
    title: "Dossiê e checagem",
    who: "Pesquisador de Notícias e Verificador de Fatos",
    text: "Enquanto o Pesquisador monta o dossiê, o Verificador de Fatos classifica cada afirmação como confirmada, não confirmada, imprecisa ou em disputa.",
    tone: "agent",
  },
  {
    icon: Scissors,
    title: "Roteiro e revisão",
    who: "Roteirista de Notícias e Revisor Editorial",
    text: "O Roteirista escreve o longo e o curto, com blocos, duração e contagem de palavras; o Revisor confere atribuição, datas, números e ritmo contra o dossiê e a checagem.",
    tone: "agent",
  },
  {
    icon: UserCheck,
    title: "Aprovação do texto",
    who: "Eu (portão humano)",
    text: "Nada vira voz ou vídeo antes de eu aprovar o texto. É o primeiro portão humano do fluxo.",
    tone: "human",
  },
  {
    icon: Mic,
    title: "Mídia e narração",
    who: "Produtor de Mídia",
    text: "Testes de pronúncia, voz e RVC, trilha, cenas em HyperFrames, render em FFmpeg, capa, folhas de contato e sincronia.",
    tone: "agent",
  },
  {
    icon: ListChecks,
    title: "Pacote e capas",
    who: "Estrategista de Publicação",
    text: "Três títulos contados, descrição com capítulos extraídos do MP4 final, tags, hashtags e capas horizontal e vertical. Pode rodar em paralelo à mídia.",
    tone: "agent",
  },
  {
    icon: ShieldCheck,
    title: "Conferência técnica",
    who: "Script de conferência",
    text: "O conferir-entrega.mjs checa resolução, fps, duração, volume (-14,5 LUFS), pico e se cada capítulo cai no início do bloco certo do MP4.",
    tone: "check",
  },
  {
    icon: UserCheck,
    title: "Aprovação do envio",
    who: "Produtor Editorial e eu (portão humano)",
    text: "O cartão mostra escopo, riscos e pasta. Nada sobe sem o meu clique. No autoral, o pacote precisa de bloco aprovado e hash SHA-256 do arquivo (e da capa quando há capa).",
    tone: "human",
  },
  {
    icon: Youtube,
    title: "Publicação pela API",
    who: "Publicador do YouTube",
    text: "O publicar.mjs envia pela API oficial do YouTube. Repost sai sempre privado; só eu mudo a visibilidade no YouTube Studio. Capas verticais de Shorts e o campo de vídeo relacionado ficam para o Studio.",
    tone: "publish",
  },
];

const externalLinkClass =
  "inline-flex items-center gap-1.5 font-medium text-cyan-800 underline decoration-cyan-700/30 underline-offset-4 transition-colors hover:decoration-cyan-700";

function DetailNav() {
  return (
    <nav
      aria-label="Navegação da página do Ecos de Hermes"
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

function More({
  summary,
  children,
  className = "mt-4",
}: {
  summary: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <details
      className={`group rounded-xl border border-gray-200 bg-white/70 open:bg-white ${className}`}
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-4 py-3 text-sm font-medium text-cyan-800 transition-colors hover:bg-gray-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700 [&::-webkit-details-marker]:hidden">
        {summary}
        <ChevronDown
          className="h-4 w-4 shrink-0 transition-transform duration-200 group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>
      <div className="border-t border-gray-200 px-4 py-4 md:px-5 md:py-5">
        {children}
      </div>
    </details>
  );
}

type ShotProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: ReactNode;
  className?: string;
};

function Shot({ src, alt, width, height, caption, className = "" }: ShotProps) {
  return (
    <figure className={className}>
      <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
          className="h-auto w-full"
        />
      </div>
      <figcaption className="mt-3 text-sm leading-relaxed text-gray-500">
        {caption}
      </figcaption>
    </figure>
  );
}

const agentToneClass: Record<AgentTone, string> = {
  agent: "border-gray-200 bg-white",
  human: "border-cyan-700/30 bg-cyan-50/80",
  check: "border-gray-200 bg-gray-50/80",
  publish: "border-slate-300 bg-white",
};

const agentNumberClass: Record<AgentTone, string> = {
  agent: "text-gray-500",
  human: "text-cyan-800",
  check: "text-gray-500",
  publish: "text-slate-600",
};

export function EcosDetail() {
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
          <div className="container max-w-5xl mx-auto pb-10 pt-10 md:pb-20 md:pt-20">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
              Projeto autoral · tecnologia e comunicação
            </p>
            <div className="mt-4 flex items-center gap-4 md:gap-5">
              <img
                src={logo}
                alt="Símbolo do Ecos de Hermes: caduceu dourado em fundo preto"
                width={460}
                height={460}
                decoding="async"
                {...{ fetchpriority: "high" }}
                className="h-14 w-14 shrink-0 rounded-xl object-cover ring-1 ring-white/10 md:h-16 md:w-16"
              />
              <h1 className="max-w-3xl text-balance text-4xl font-bold tracking-tight md:text-6xl">
                Por dentro do Ecos de Hermes
              </h1>
            </div>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg">
              O Ecos de Hermes nasceu em 2024 para transformar uma matéria em
              Short. Hoje é um sistema próprio de vídeo-notícia, operado desde
              dezembro de 2026 também por nove agentes, com aprovação humana no
              texto e no envio. A página abre com essa POC e conta como o app
              chegou até ela.
            </p>

            <ul
              aria-label="Resumo do projeto Ecos de Hermes"
              className="mt-6 flex flex-wrap gap-2 text-xs text-slate-200 sm:mt-8 sm:gap-2.5 sm:text-sm"
            >
              {facts.map((fact) => (
                <li
                  key={fact}
                  className="rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-1 sm:px-3 sm:py-1.5"
                >
                  {fact}
                </li>
              ))}
            </ul>

            <nav
              aria-label="Ir para uma seção"
              className="mt-8 flex flex-wrap gap-2.5 sm:mt-10 sm:gap-3"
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
          id="agentes"
          aria-labelledby="agentes-title"
          className="border-y border-gray-200/80 bg-gray-50/70"
        >
          <div className="container max-w-5xl mx-auto py-8 md:py-20">
            <SectionIntro
              eyebrow="01 · POC com agentes · dezembro de 2026"
              titleId="agentes-title"
              title="O método saiu do app e virou operação assistida"
              lead="Em dezembro de 2026, uma frente separada do app colocou o método do Ecos de Hermes para rodar com uma equipe de nove agentes de IA no OpenBot, sobre o OpenCode. A proposta nunca foi gerar vídeo sem gente no controle: era ver o método virar rotina de canal com portões humanos claros."
            />

            <More summary="Como as peças se encaixam: OpenBot, OpenCode e o app">
              <p className="max-w-4xl text-sm leading-relaxed text-gray-700">
                O{" "}
                <strong className="font-semibold text-slate-950">OpenBot</strong>{" "}
                é a camada de equipe: agentes com perfis próprios, mensagens,
                cartões de aprovação, rotinas agendadas, banco e arquivos
                compartilhados. O{" "}
                <strong className="font-semibold text-slate-950">
                  OpenCode
                </strong>{" "}
                é o ambiente onde cada agente roda, lê e escreve arquivos e usa
                ferramentas. O pipeline de mídia não chama o OpenCode; quem o
                usa são os agentes. O app Ecos de Hermes não é chamado nem
                alterado: a ligação é de método e identidade (a pasta{" "}
                <code className="rounded bg-gray-100 px-1 py-0.5 font-mono text-[0.95em] text-slate-800">
                  brand/
                </code>
                , HyperFrames, RVC, Whisper e FFmpeg), em arquivos
                compartilhados e espaços de trabalho fora do monorepo.
              </p>
            </More>

            <h3 className="mt-10 text-xl font-semibold tracking-tight text-slate-950 md:text-2xl">
              O fluxo com os nove agentes
            </h3>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-gray-600">
              O Produtor Editorial coordena, não publica e me traz o cartão de
              aprovação. Oito skills de vídeo organizam o método, e a rotina de
              monitoramento acompanha 28 canais por RSS oficial: 20 vozes e 8
              fontes, com uma voz inativa.
            </p>

            <AgentFlowSimulation stages={agentSteps} />

            <More summary="Ver o papel de cada um dos nove agentes">
              <ol className="grid gap-3 md:grid-cols-3">
                {agentSteps.map((step, index) => {
                  const Icon = step.icon;
                  return (
                    <li
                      key={step.title}
                      className={`rounded-xl border p-4 shadow-sm ${agentToneClass[step.tone]}`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-cyan-800 ring-1 ring-gray-200">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span
                          className={`text-xs font-semibold tabular-nums ${agentNumberClass[step.tone]}`}
                        >
                          0{index + 1}
                        </span>
                      </div>
                      <h4 className="mt-2.5 text-[15px] font-semibold tracking-tight text-slate-950">
                        {step.title}
                      </h4>
                      <p className="mt-0.5 text-xs font-medium text-cyan-800">
                        {step.who}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-gray-600">
                        {step.text}
                      </p>
                    </li>
                  );
                })}
              </ol>
            </More>

            <div className="mt-10">
              <h3 className="text-xl font-semibold tracking-tight text-slate-950 md:text-2xl">
                O que já rodou de ponta a ponta
              </h3>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-gray-600">
                A fase exploratória foi de 5 a 10/12/2026, com quatro pautas
                autorais em rascunho e sem upload pela API. A operação real
                começou em 11/12: os 33 envios concluídos entre 11 e 18/12 estão
                abaixo.
              </p>

              <div className="mt-5 grid gap-6 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:p-7">
                <div>
                  <p className="text-5xl font-bold tracking-tight text-slate-950">
                    33
                  </p>
                  <p className="mt-1 text-base font-semibold text-slate-950">
                    envios concluídos pela API
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">
                    Entre 11 e 18 de dezembro de 2026, 7 autorais e 26 reposts.
                    Todos os 33 aparecem como processados.
                  </p>
                </div>

                <div className="space-y-5">
                  <div>
                    <div className="flex items-center justify-between gap-3 text-xs font-medium text-gray-500">
                      <span>Por tipo</span>
                      <span>33 envios</span>
                    </div>
                    <div
                      className="mt-2 flex h-4 overflow-hidden rounded-full bg-gray-100"
                      role="img"
                      aria-label="Por tipo: 7 autorais e 26 reposts de um total de 33 envios."
                    >
                      <div
                        className="h-full bg-cyan-700"
                        style={{ width: `${(7 / 33) * 100}%` }}
                      />
                      <div
                        className="h-full bg-slate-400"
                        style={{ width: `${(26 / 33) * 100}%` }}
                      />
                    </div>
                    <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-gray-700">
                      <span className="inline-flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="h-2.5 w-2.5 rounded-full bg-cyan-700"
                        />
                        7 autorais
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="h-2.5 w-2.5 rounded-full bg-slate-400"
                        />
                        26 reposts
                      </span>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-3 text-xs font-medium text-gray-500">
                      <span>Visibilidade em 18/12/2026</span>
                      <span>consulta de estado</span>
                    </div>
                    <div
                      className="mt-2 flex h-4 overflow-hidden rounded-full bg-gray-100"
                      role="img"
                      aria-label="Visibilidade em 18 de dezembro de 2026: 27 públicos e 6 privados."
                    >
                      <div
                        className="h-full bg-cyan-700"
                        style={{ width: `${(27 / 33) * 100}%` }}
                      />
                      <div
                        className="h-full bg-slate-500"
                        style={{ width: `${(6 / 33) * 100}%` }}
                      />
                    </div>
                    <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-gray-700">
                      <span className="inline-flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="h-2.5 w-2.5 rounded-full bg-cyan-700"
                        />
                        27 públicos (7 autorais e 20 reposts)
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="h-2.5 w-2.5 rounded-full bg-slate-500"
                        />
                        6 privados (reposts)
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-gray-500">
                Fonte: os 33 resultados de upload e a consulta de estado de
                18/12/2026. A visibilidade pode mudar no YouTube Studio; os 6
                privados são reposts que mantive fechados.
              </p>
            </div>

            <div className="mt-8 grid gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-start">
              <Shot
                src={pocFrame}
                alt="Quadro escuro com o logo do Eventos em Foco, o título 42 horas na quarta e uma linha do tempo de 14/12 a 16/12"
                width={1440}
                height={810}
                caption="Quadro do vídeo autoral sobre a escala 5x2, produzido na POC em 13/12/2026, com cenas em HyperFrames e a identidade do Eventos em Foco."
              />

              <article className="flex flex-col rounded-2xl border border-cyan-700/20 bg-white p-5 shadow-sm md:p-6">
                <div className="flex items-center gap-2.5 text-cyan-800">
                  <UserCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <h3 className="text-base font-semibold tracking-tight text-slate-950">
                    O que continua humano
                  </h3>
                </div>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-gray-600 list-disc pl-5 marker:text-cyan-700/70">
                  <li>
                    Aprovação do texto antes de gerar voz e vídeo, e do envio no
                    cartão.
                  </li>
                  <li>
                    No autoral, o envio só passa com bloco aprovado e hash
                    SHA-256 do arquivo.
                  </li>
                  <li>
                    Visibilidade dos vídeos, capas verticais de Shorts e o campo
                    &quot;Vídeo relacionado&quot; ficam comigo no YouTube
                    Studio.
                  </li>
                  <li>Reposts saem sempre privados pela API.</li>
                </ul>
                <p className="mt-4 rounded-xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white">
                  Operação assistida, não produção autônoma.
                </p>
                <p className="mt-3 text-xs leading-relaxed text-gray-500">
                  Depende de máquina ligada, OpenBot rodando e credencial OAuth
                  válida.
                </p>
              </article>
            </div>

            <More summary="E os reposts de terceiros?">
              <p className="text-sm leading-relaxed text-gray-600">
                Desde 14/12, um motor único baixa o vídeo, transcreve com
                Whisper em cache, sugere e valida cortes, renderiza o longo e os
                cortes direto da fonte e roda a conferência. Todo repost sobe
                privado pela API; só eu mudo a visibilidade no YouTube Studio.
              </p>
            </More>

            <div className="mt-8">
              <h3 className="text-lg font-semibold tracking-tight text-slate-950">
                Ganhos medidos e limites
              </h3>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4">
                <div className="rounded-2xl border bg-white p-4 shadow-sm">
                  <p className="text-lg font-bold tracking-tight text-slate-950 sm:text-2xl md:text-3xl">
                    ~2 min 45 s
                  </p>
                  <p className="mt-1 text-xs font-semibold leading-snug text-slate-950 sm:text-sm">
                    do download aos MP4s prontos no motor de repost
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-gray-600 sm:text-sm">
                    Rodada de repost de 14/12/2026, com conferência e folhas de
                    contato; 124,6 s com a transcrição em cache.
                  </p>
                </div>
                <div className="rounded-2xl border bg-white p-4 shadow-sm">
                  <p className="text-lg font-bold tracking-tight text-slate-950 sm:text-2xl md:text-3xl">
                    140,12 s
                  </p>
                  <p className="mt-1 text-xs font-semibold leading-snug text-slate-950 sm:text-sm">
                    para renderizar as 4 peças de um pacote em paralelo (2 de
                    cada vez)
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-gray-600 sm:text-sm">
                    Rodada de 18/12/2026: soma das etapas de 169,5 s e áudio em
                    -14,5 LUFS.
                  </p>
                </div>
              </div>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-gray-600 list-disc pl-5 marker:text-cyan-700/70">
                <li>
                  Na rodada da escala 5x2, em 13/12, a conferência automática
                  pegou capítulos até 13 s adiantados antes de qualquer envio.
                </li>
                <li>
                  Um repost feito à mão em 13/12 levou cerca de 2 h até o
                  pacote, em outro escopo; não há medição de ganho percentual do
                  fluxo inteiro contra o pipeline do Ecos de Hermes.
                </li>
              </ul>
            </div>

            <p className="mt-10 border-t border-gray-200 pt-6 text-sm">
              <a
                href="#linha-do-tempo"
                className="inline-flex items-center gap-1.5 font-medium text-cyan-800 underline decoration-cyan-700/30 underline-offset-4 transition-colors hover:decoration-cyan-700"
              >
                Ver a história do app, de 2024 à operação com agentes
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </p>
          </div>
        </section>

        <section
          id="como-funciona"
          aria-labelledby="como-funciona-title"
          className="border-t border-gray-100"
        >
          <div className="container max-w-5xl mx-auto py-8 md:py-20">
            <SectionIntro
              eyebrow="02 · Por dentro do sistema"
              titleId="como-funciona-title"
              title="Da matéria ao vídeo, em seis etapas"
              lead="O app reúne cinco aplicativos no mesmo repositório. Cada parte pode rodar no navegador, na nuvem ou localmente, conforme custo, privacidade e motor disponível."
            />

            <ol className="mt-8 grid gap-x-8 gap-y-6 md:grid-cols-2">
              {pipelineSteps.map((step, index) => (
                <li key={step.title} className="border-t border-gray-200 pt-4">
                  <div className="flex items-baseline gap-3">
                    <span className="text-xs font-semibold tabular-nums text-cyan-800">
                      0{index + 1}
                    </span>
                    <h3 className="text-base font-semibold tracking-tight text-slate-950">
                      {step.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-gray-600">
                    {step.text}
                  </p>
                </li>
              ))}
            </ol>

            <Shot
              className="mt-8"
              src={appArtigo}
              alt="Tela de artigo do Ecos de Hermes com o botão Extrair dados do artigo e os campos Título e Corpo do formulário"
              width={1224}
              height={448}
              caption={
                <>
                  <span className="font-medium text-slate-950">
                    Extração de matéria.
                  </span>{" "}
                  Botão de extrair e formulário de dados do artigo, na captura
                  de 18/12/2026.
                </>
              }
            />
            <More summary="Ver a tela inicial atual do app">
              <Shot
                src={appAtual}
                alt="Tela inicial atual do Ecos de Hermes, em português, com o caduceu dourado, o título Boas-vindas ao Ecos de Hermes, o botão Comece Já e os cartões Notícias Globais e Vídeos de Redes Sociais"
                width={1400}
                height={668}
                caption={
                  <>
                    <span className="font-medium text-slate-950">
                      A entrada do app.
                    </span>{" "}
                    A mesma marca do começo, agora com biblioteca,
                    monitoramento, radar, social, tradução e thumbnail do outro
                    lado.
                  </>
                }
              />
            </More>

            <div className="mt-5 rounded-xl border border-cyan-700/15 bg-cyan-50/50 px-4 py-3 text-sm leading-relaxed text-gray-700">
              <span className="font-medium text-slate-950">
                IA sem dependência de um só fornecedor:
              </span>{" "}
              a mesma tarefa pode rodar na IA embutida do Chrome, no Google
              GenAI, na Groq, no OpenRouter ou em um modelo local via
              llama-server, com fallback entre eles.
            </div>
          </div>
        </section>

        <section
          id="tecnologias"
          aria-labelledby="tecnologias-title"
          className="border-t border-gray-100"
        >
          <div className="container max-w-5xl mx-auto py-8 md:py-20">
            <SectionIntro
              eyebrow="03 · Ferramentas por camada"
              titleId="tecnologias-title"
              title="As tecnologias por trás de cada etapa"
              lead="Agrupadas por função, sem virar uma lista de palavras-chave. Todas fazem parte do que está no projeto hoje."
            />

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {techLayers.map((layer) => {
                const Icon = layer.icon;
                return (
                  <article
                    key={layer.title}
                    className={`rounded-2xl border p-4 shadow-sm md:p-5 ${
                      layer.highlight
                        ? "border-cyan-700/25 bg-cyan-50/40"
                        : "bg-card"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 text-cyan-800">
                      <Icon
                        className="h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <h3 className="text-base font-semibold tracking-tight text-slate-950">
                        {layer.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">
                      {layer.text}
                    </p>
                    <ul
                      aria-label={`Tecnologias da camada ${layer.title}`}
                      className="mt-3 flex flex-wrap gap-1.5"
                    >
                      {layer.items.map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-gray-200 bg-white px-2 py-0.5 text-[11px] font-medium text-gray-700"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>

            <p className="mt-5 max-w-3xl text-sm leading-relaxed text-gray-500">
              O monorepo cobre interface, backend, vídeo e dados; a POC com
              agentes, no início da página, roda fora dele, no OpenBot, com o
              mesmo método e as mesmas ferramentas de mídia.
            </p>
          </div>
        </section>

        <section
          id="linha-do-tempo"
          aria-labelledby="linha-do-tempo-title"
          className="border-t border-gray-100"
        >
          <div className="container max-w-5xl mx-auto py-8 md:py-20">
            <SectionIntro
              eyebrow="04 · A história em cinco fases"
              titleId="linha-do-tempo-title"
              title="De uma matéria a um estúdio de vídeo"
              lead="Cada fase resolveu um problema diferente. O histórico do repositório registra 719 commits entre junho de 2024 e novembro de 2026; são evidência de trabalho, não medida de impacto."
            />

            <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-base font-semibold tracking-tight text-slate-950">
                  O ritmo do projeto em commits
                </h3>
                <p className="text-xs text-gray-500">
                  19/06/2024 a 08/11/2026 · 719 commits no main
                </p>
              </div>
              <div
                className="mt-4 space-y-2.5"
                role="img"
                aria-label="Commits por ano: 313 em 2024, 95 em 2025 e 311 em 2026 até 8 de novembro. Total de 719."
              >
                {commitYears.map((item) => (
                  <div key={item.year} className="flex items-center gap-3">
                    <span className="w-14 text-sm font-medium text-gray-600">
                      {item.year}
                    </span>
                    <div className="h-3 flex-1 overflow-hidden rounded-full bg-gray-100">
                      <div
                        className="h-full rounded-full bg-cyan-700"
                        style={{ width: `${item.pct}%` }}
                      />
                    </div>
                    <span className="w-10 text-right text-sm font-semibold tabular-nums text-slate-950">
                      {item.count}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-xs leading-relaxed text-gray-500">
                * 2026 até 08/11, data do último commit no main. O repositório e
                o canal seguem em uso em dezembro.
              </p>
            </div>

            <ol className="relative mt-8 space-y-6 border-l border-gray-200 pl-6 md:pl-10">
              <li className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[30px] top-7 h-3 w-3 rounded-full bg-cyan-700 ring-4 ring-white md:-left-[46px]"
                />
                <article className="rounded-2xl border bg-card p-5 shadow-sm md:p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-800">
                    Fase 1 · junho a dezembro de 2024
                  </p>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight text-slate-950 md:text-2xl">
                    Origem: a matéria vira Short
                  </h3>
                  <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-gray-600">
                    O canal Eventos em Foco foi criado em 8 de junho de 2024.
                    Onze dias depois veio o primeiro commit, um experimento que
                    pegava uma matéria, pedia um roteiro curto à IA e montava o
                    vídeo no Remotion com efeito de digitação e narração
                    sintética.
                  </p>
                  <More summary="Detalhes e captura da fase 1">
                    <ul className="space-y-2 text-sm leading-relaxed text-gray-600 list-disc pl-5 marker:text-cyan-700/70">
                      <li>
                        19/06/2024: primeiro commit,{" "}
                        <span className="font-medium text-slate-800">
                          generate short from article v1
                        </span>
                        , e MVP no mesmo mês.
                      </li>
                      <li>
                        Extração da matéria com Puppeteer (navegador
                        automatizado), roteiro com IA, voz, legenda e imagens
                        sugeridas.
                      </li>
                      <li>
                        Tradução, Whisper (transcrição de áudio), Edge-TTS e RVC
                        (conversão de voz) entram ao longo do ano.
                      </li>
                      <li>
                        Em dezembro, o backend sai de Python e Django para
                        Express com TypeScript (v1.0.0 em 15/12), e cinco
                        projetos separados são reunidos em um monorepo Nx
                        (31/12).
                      </li>
                    </ul>
                    <Shot
                      className="mt-4"
                      src={app2024}
                      alt="Tela inicial antiga do Ecos de Hermes, em inglês, com o caduceu dourado, o título Welcome to Echos of Hermes, os botões Article e Social e os cartões Global News e Social Media Videos"
                      width={1400}
                      height={787}
                      caption="A tela inicial do app no README do repositório, em 2024: a proposta era transformar notícia em vídeo curto."
                    />
                  </More>
                </article>
              </li>

              <li className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[30px] top-7 h-3 w-3 rounded-full bg-cyan-700 ring-4 ring-white md:-left-[46px]"
                />
                <article className="rounded-2xl border bg-card p-5 shadow-sm md:p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-800">
                    Fase 2 · janeiro a dezembro de 2025
                  </p>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight text-slate-950 md:text-2xl">
                    Consolidação: mais formatos e módulos
                  </h3>
                  <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-gray-600">
                    Janeiro começou com três versões seguidas, da v1.1.0 à
                    v1.3.0: interface traduzida, layout horizontal, capa e
                    páginas de fundos imobiliários e de tendências. Depois de
                    março, com a TOTVS, o ritmo diminuiu, mas não parou: foram 95
                    commits em 2025.
                  </p>
                  <More summary="Números e módulos da fase 2">
                    <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                      {phase2Facts.map((fact) => (
                        <div
                          key={fact.value}
                          className="rounded-xl border border-gray-200 bg-gray-50/70 p-4"
                        >
                          <dt className="sr-only">{fact.label}</dt>
                          <dd>
                            <span className="block text-[15px] font-semibold leading-snug tracking-tight text-slate-950">
                              {fact.value}
                            </span>
                            <span className="mt-1 block text-xs leading-relaxed text-gray-500">
                              {fact.label}
                            </span>
                          </dd>
                        </div>
                      ))}
                    </dl>
                    <p className="mt-3 text-sm leading-relaxed text-gray-600">
                      Também entraram a extração de artigos em lote, a automação
                      de upload e o download de vídeos do Instagram.
                    </p>
                  </More>
                </article>
              </li>

              <li className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[30px] top-7 h-3 w-3 rounded-full bg-cyan-700 ring-4 ring-white md:-left-[46px]"
                />
                <article className="rounded-2xl border bg-card p-5 shadow-sm md:p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-800">
                    Fase 3 · fevereiro a setembro de 2026
                  </p>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight text-slate-950 md:text-2xl">
                    IA no navegador e a retomada
                  </h3>
                  <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-gray-600">
                    Em fevereiro e março, a geração de texto passou a usar o
                    Google GenAI e depois a IA embutida do Chrome (Gemini Nano),
                    no próprio navegador. Em setembro, com 113 commits, o
                    projeto virou ferramenta de produção: biblioteca de imagens
                    em banco local com busca por IA, preview do vídeo na página
                    do artigo, roteiro em duas fases, motor local via
                    llama-server com fallback para o navegador, capa automática,
                    títulos, capítulos e ajuste de ritmo.
                  </p>
                  <More summary="Detalhes e captura da fase 3">
                    <ul className="space-y-2 text-sm leading-relaxed text-gray-600 list-disc pl-5 marker:text-cyan-700/70">
                      <li>
                        Mai/2026: extração de artigos em segundo plano (Web
                        Worker) e classificação automática com IA.
                      </li>
                      <li>
                        Set/2026: 113 commits, biblioteca em SQLite e preview na
                        página do artigo.
                      </li>
                      <li>
                        Gancho na primeira frase e mais controle sobre o ritmo
                        do vídeo.
                      </li>
                    </ul>
                    <Shot
                      className="mt-4"
                      src={appIa}
                      alt="Bloco Built-in AI (Frontend) da tela de Configurações do Ecos de Hermes, com status available e o botão Verificar requisitos"
                      width={1224}
                      height={219}
                      caption="As Configurações do app em 18/12/2026 mostram a IA embutida do navegador disponível."
                    />
                  </More>
                </article>
              </li>

              <li className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[30px] top-7 h-3 w-3 rounded-full bg-cyan-700 ring-4 ring-white md:-left-[46px]"
                />
                <article className="rounded-2xl border bg-card p-5 shadow-sm md:p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-800">
                    Fase 4 · outubro de 2026
                  </p>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight text-slate-950 md:text-2xl">
                    Segunda geração: IA com escolha de motor e vídeo mais rápido
                  </h3>
                  <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-gray-600">
                    Outubro teve 132 commits e mudou a base. O roteiro passou a
                    escolher o motor de IA conforme a necessidade (Google GenAI,
                    IA do navegador, Groq, OpenRouter ou modelo local), com
                    fallback, e a seguir uma duração-alvo de 30, 60, 90 ou 180
                    segundos. No vídeo, o HyperFrames entrou como camada visual
                    em HTML e CSS e o FFmpeg virou o compositor principal, com o
                    Remotion nas placas estáticas.
                  </p>
                  <More summary="Detalhes da fase 4">
                    <ul className="space-y-2 text-sm leading-relaxed text-gray-600 list-disc pl-5 marker:text-cyan-700/70">
                      <li>
                        Pipeline que não perde trabalho: cada linha de voz é
                        gerada e repetida sozinha, com logs por etapa, estado
                        explícito e transcrição retomável.
                      </li>
                      <li>
                        Biblioteca de imagens e vídeos, capa com detecção de
                        rosto (MediaPipe BlazeFace) e escolha automática do
                        quadro.
                      </li>
                      <li>
                        Social: download por yt-dlp e Cobalt, transcrição,
                        sugestão de cortes, capítulos, metadados e formatos
                        horizontal e vertical.
                      </li>
                      <li>
                        Radar de tópicos: mede demanda com yt-dlp, compara com o
                        histórico do canal, detecta picos e aceleração, cruza
                        sinais públicos de busca e bases abertas e agrupa
                        assuntos com embeddings locais.
                      </li>
                      <li>
                        Os ganhos de render medidos em outubro estão em{" "}
                        <a href="#avancos" className={externalLinkClass}>
                          Avanços
                        </a>
                        .
                      </li>
                    </ul>
                  </More>
                </article>
              </li>

              <li className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[30px] top-7 h-3 w-3 rounded-full bg-cyan-700 ring-4 ring-white md:-left-[46px]"
                />
                <article className="rounded-2xl border bg-card p-5 shadow-sm md:p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-800">
                    Fase 5 · novembro de 2026 até hoje
                  </p>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight text-slate-950 md:text-2xl">
                    Método editorial e operação do canal
                  </h3>
                  <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-gray-600">
                    Em novembro, o radar passou a usar a API oficial do YouTube
                    como fonte primária, com controle de cota e fallback para
                    yt-dlp. O Whisper large-v3-turbo virou padrão (14,6x mais
                    rápido que o large-v3, com cerca de 2,7% de divergência de
                    palavras) e entrou a detecção de fala VAD. O método saiu do
                    código e foi escrito na pasta{" "}
                    <code className="rounded bg-gray-100 px-1 py-0.5 font-mono text-[0.95em] text-slate-800">
                      brand/
                    </code>
                    : pesquisa com fonte primária, portão de pauta, roteiro,
                    falas, áudio, alinhamento, composição, capítulos e
                    metadados.
                  </p>

                  <More summary="Estudo do canal (08/11/2026): números e leitura">
                    <div className="rounded-xl border border-cyan-700/15 bg-cyan-50/50 p-4">
                      <h4 className="text-sm font-semibold tracking-tight text-slate-950">
                        O que os dados do canal mostraram
                      </h4>
                      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-gray-700">
                        Vinte e nove vídeos longos em seis dias somaram 4.675
                        visualizações, com mediana de 38. Nos últimos 50
                        uploads, os 27 Shorts respondiam por 82,6% das
                        visualizações. A leitura: o gargalo estava em
                        distribuição e embalagem, não em retenção; daí a virada
                        para menos volume, mais pauta, fonte e embalagem.
                      </p>
                      <div className="mt-4 rounded-xl border border-gray-200 bg-white p-4">
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gray-500">
                          Mediana de visualizações por vídeo · últimos 50
                          uploads
                        </p>
                        <div
                          className="mt-3 space-y-2.5"
                          role="img"
                          aria-label="Mediana de visualizações nos últimos 50 uploads: Shorts com 1.129 e vídeos longos com 31. Os 27 Shorts somavam 82,6% das visualizações."
                        >
                          <div className="flex items-center gap-3">
                            <span className="w-16 text-sm font-medium text-gray-600">
                              Shorts
                            </span>
                            <div className="h-3 flex-1 overflow-hidden rounded-full bg-gray-100">
                              <div className="h-full w-full rounded-full bg-cyan-700" />
                            </div>
                            <span className="w-16 text-right text-sm font-semibold tabular-nums text-slate-950">
                              1.129
                            </span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="w-16 text-sm font-medium text-gray-600">
                              Longos
                            </span>
                            <div className="h-3 flex-1 overflow-hidden rounded-full bg-gray-100">
                              <div className="h-full w-[3%] min-w-1.5 rounded-full bg-slate-500" />
                            </div>
                            <span className="w-16 text-right text-sm font-semibold tabular-nums text-slate-950">
                              31
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </More>
                </article>
              </li>
            </ol>
          </div>
        </section>

        <section
          id="avancos"
          aria-labelledby="avancos-title"
          className="border-t border-gray-100"
        >
          <div className="container max-w-5xl mx-auto py-8 md:py-20">
            <SectionIntro
              eyebrow="05 · O que eu destacaria"
              titleId="avancos-title"
              title="Seis avanços que explicam a evolução"
              lead="Mais do que uma lista de recursos, o que mudou foi a ambição do projeto: de publicar por volume a controlar qualidade, custo e pauta."
            />

            <ol className="mt-8 grid gap-3 md:grid-cols-2 md:gap-4">
              {advances.map((advance, index) => {
                const Icon = advance.icon;
                return (
                  <li
                    key={advance.title}
                    className="rounded-2xl border bg-card p-4 shadow-sm md:p-5"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-50 text-cyan-800 ring-1 ring-cyan-700/10">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="text-xs font-semibold tabular-nums text-gray-500">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-2.5 text-base font-semibold tracking-tight text-slate-950">
                      {advance.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-gray-600">
                      {advance.text}
                    </p>
                  </li>
                );
              })}
            </ol>

            <More summary="Tamanho do projeto hoje: 5 aplicativos e 4 pacotes">
              <p className="text-sm leading-relaxed text-gray-600">
                Aplicativos: client, video-tts, video-template, rvc e
                video-hyperframes. Pacotes compartilhados: types, youtube-upload,
                clip-processor e input-controller. Há testes com Vitest e
                verificadores de render que comparam quadros com semelhança
                mínima de 0,95.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                A operação assistida por agentes é a frente mais recente e abre
                esta página.{" "}
                <a href="#agentes" className={externalLinkClass}>
                  Rever a POC com agentes
                </a>
              </p>
            </More>
          </div>
        </section>

        <section
          id="canal"
          aria-labelledby="canal-title"
          className="border-t border-gray-100"
        >
          <div className="container max-w-5xl mx-auto py-8 md:py-20">
            <SectionIntro
              eyebrow="06 · Onde o método vira vídeo"
              titleId="canal-title"
              title="Canal Eventos em Foco"
              lead="É no canal que o sistema encontra a audiência. Os números são os totais exibidos pela página pública em 18/12/2026: acumulados, não medem um vídeo específico nem a POC."
            />

            <dl className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {[
                {
                  value: "15,1 mil",
                  label: "inscritos (valor arredondado exibido pelo YouTube)",
                },
                { value: "7.440.849", label: "visualizações totais" },
                { value: "3.941", label: "vídeos no canal" },
                { value: "8 jun 2024", label: "data de criação do canal" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border bg-card p-4 shadow-sm md:p-5"
                >
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="block text-xl font-bold tracking-tight tabular-nums text-slate-950 sm:text-2xl md:text-3xl">
                      {stat.value}
                    </span>
                    <span className="mt-1 block text-xs leading-snug text-gray-600 sm:text-sm">
                      {stat.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-xs leading-relaxed text-gray-500">
              Página pública do canal @EventosEmFoco, aba Sobre, consultada em
              18/12/2026.
            </p>

            <figure className="mt-8 overflow-hidden rounded-2xl border border-slate-900/10 bg-[#101B2D] text-white shadow-sm">
              <div className="grid gap-px bg-white/10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)]">
                <div className="flex items-center bg-[#101B2D] p-4 sm:p-6">
                  <img
                    src={marcaBanner}
                    alt="Banner atual do canal Eventos em Foco: marca centralizada sobre fundo azul-marinho, com filete vermelho e a frase Notícias em vídeo"
                    width={1280}
                    height={720}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full rounded-lg ring-1 ring-white/10"
                  />
                </div>
                <div className="flex flex-col justify-between gap-4 bg-[#101B2D] p-4 sm:p-6">
                  <div className="flex items-center justify-between gap-4">
                    <img
                      src={marcaLogo}
                      alt="Logo atual do Eventos em Foco: lupa azul-clara e nome em duas linhas, com Foco em vermelho"
                      width={1128}
                      height={348}
                      loading="lazy"
                      decoding="async"
                      className="h-auto w-full min-w-0 max-w-[180px]"
                    />
                    <div className="flex shrink-0 flex-col items-center gap-1.5">
                      <img
                        src={marcaAvatar}
                        alt="Avatar atual do canal: quadrado azul-marinho com apenas a lupa, sem letras"
                        width={320}
                        height={320}
                        loading="lazy"
                        decoding="async"
                        className="h-12 w-12 rounded-xl ring-1 ring-white/10"
                      />
                      <span className="text-[11px] font-medium text-slate-300">
                        só a lupa
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                    <p className="text-xs text-slate-300">
                      Montserrat 700 · paleta
                    </p>
                    <ul
                      aria-label="Paleta atual da marca"
                      className="flex items-center gap-3"
                    >
                      {[
                        { hex: "#101B2D", label: "azul-marinho" },
                        { hex: "#91B9CC", label: "azul-claro" },
                        { hex: "#D7263B", label: "vermelho" },
                        { hex: "#FFFFFF", label: "branco" },
                      ].map((color) => (
                        <li
                          key={color.hex}
                          className="inline-flex items-center"
                          title={`${color.label} ${color.hex}`}
                        >
                          <span
                            aria-hidden="true"
                            className="h-4 w-4 rounded-full ring-1 ring-white/30"
                            style={{ backgroundColor: color.hex }}
                          />
                          <span className="sr-only">
                            {color.label} {color.hex}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              <figcaption className="border-t border-white/10 px-5 py-3 text-xs leading-relaxed text-slate-300">
                Marca atual do Eventos em Foco: logo completa, avatar só com a
                lupa, banner do canal e paleta. Arquivos de 11/12/2026.
              </figcaption>
            </figure>

            <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <p className="max-w-2xl text-sm leading-relaxed text-gray-600">
                A mesma marca aparece nos quadros em HyperFrames, nas capas e
                nos cortes da POC. O diagnóstico de novembro mostrou que
                crescer não era só volume: era pauta com fonte, contexto e
                embalagem melhor.
              </p>
              <Button asChild className="shrink-0">
                <a
                  href={channelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Abrir o canal Eventos em Foco no YouTube"
                >
                  <Youtube aria-hidden="true" />
                  Abrir canal no YouTube
                  <ExternalLink aria-hidden="true" />
                </a>
              </Button>
            </div>
          </div>
        </section>

        <div className="container max-w-5xl mx-auto border-t border-gray-100 py-6 md:py-8">
          <More summary="Fontes e escopo:" className="mt-0">
            <p className="max-w-3xl text-sm leading-relaxed text-gray-500">
              histórico do repositório Echoes of Hermes (git log, README e
              pasta brand/), registros das publicações da POC e consulta de
              estado de 18/12/2026, página pública do canal consultada em
              18/12/2026 e arquivos da marca atual (11/12/2026). As capturas do
              app foram feitas localmente em 18/12/2026. Commits, visualizações
              e envios são retratos datados; totais do canal e visibilidade dos
              vídeos podem mudar.
            </p>
            <p className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-gray-600">
              <span className="font-medium text-slate-950">
                Onde ver o projeto:
              </span>
              <a
                href={channelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={externalLinkClass}
              >
                Canal Eventos em Foco no YouTube
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </p>
          </More>
        </div>

        <section
          id="contato"
          aria-labelledby="contato-title"
          className="container max-w-5xl mx-auto pb-10 md:pb-20"
        >
          <div className="rounded-2xl bg-slate-950 px-6 py-8 text-white md:px-12 md:py-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
              Contato
            </p>
            <h2
              id="contato-title"
              className="mt-3 text-3xl font-bold tracking-tight md:text-4xl"
            >
              Quer conversar sobre o projeto?
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg">
              Posso contar mais sobre as decisões de arquitetura, de vídeo e de
              operação com agentes por trás do Ecos de Hermes.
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
            <p className="max-w-xl text-xs leading-relaxed">
              Capturas do app Ecos de Hermes feitas localmente em 18/12/2026.
              Quadro de vídeo do Eventos em Foco (13/12/2026) e marca atual do
              canal (11/12/2026). Projeto autoral.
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
