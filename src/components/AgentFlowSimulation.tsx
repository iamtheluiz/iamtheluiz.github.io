import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  FolderOpen,
  Gauge,
  Pause,
  Play,
  UserCheck,
} from "lucide-react";
import avatarEstrategista from "@/assets/ecos/agents/bot-estrategista.webp";
import avatarFatos from "@/assets/ecos/agents/bot-fatos.webp";
import avatarMidia from "@/assets/ecos/agents/bot-midia.webp";
import avatarPesquisador from "@/assets/ecos/agents/bot-pesquisador.webp";
import avatarProdutor from "@/assets/ecos/agents/bot-produtor-editorial.webp";
import avatarPublicador from "@/assets/ecos/agents/bot-publicador.webp";
import avatarRevisor from "@/assets/ecos/agents/bot-revisor.webp";
import avatarRoteirista from "@/assets/ecos/agents/bot-roteirista.webp";
import avatarTendencias from "@/assets/ecos/agents/bot-tendencias.webp";

type Stage = { title: string };

type Beat = { stage: number; from: string; to: string; text: string };

// Falas ilustrativas do fluxo documentado; não são mensagens reais.
const beats: Beat[] = [
  {
    stage: 0,
    from: "Verificador de Tendências",
    to: "Pesquisador de Notícias",
    text: "Pauta validada. Pode levantar as fontes primárias?",
  },
  {
    stage: 1,
    from: "Pesquisador de Notícias",
    to: "Verificador de Fatos",
    text: "Dossiê pronto, com links, datas e trechos das fontes.",
  },
  {
    stage: 1,
    from: "Verificador de Fatos",
    to: "Roteirista de Notícias",
    text: "Afirmações conferidas e classificadas. Pode escrever.",
  },
  {
    stage: 2,
    from: "Roteirista de Notícias",
    to: "Revisor Editorial",
    text: "Roteiro do longo e do curto pronto para revisão.",
  },
  {
    stage: 2,
    from: "Revisor Editorial",
    to: "Produtor Editorial",
    text: "Revisão concluída contra o dossiê e a checagem. Pode levar ao cartão.",
  },
  {
    stage: 3,
    from: "Produtor Editorial",
    to: "Você",
    text: "Aprovação do texto antes de gerar voz e vídeo.",
  },
  {
    stage: 3,
    from: "Você",
    to: "Produtor Editorial",
    text: "Texto aprovado. Pode seguir.",
  },
  {
    stage: 4,
    from: "Produtor Editorial",
    to: "Produtor de Mídia",
    text: "Gerar voz, cenas em HyperFrames e render no FFmpeg.",
  },
  {
    stage: 5,
    from: "Produtor Editorial",
    to: "Estrategista de Publicação",
    text: "Em paralelo à mídia, preparar títulos, descrição, tags e capas.",
  },
  {
    stage: 5,
    from: "Estrategista de Publicação",
    to: "Produtor Editorial",
    text: "Pacote, descrição, tags e capas prontos.",
  },
  {
    stage: 6,
    from: "Produtor de Mídia",
    to: "Conferência técnica",
    text: "Peças prontas para a conferência.",
  },
  {
    stage: 6,
    from: "Conferência técnica",
    to: "Produtor Editorial",
    text: "Resolução, áudio e capítulos dentro do esperado.",
  },
  {
    stage: 7,
    from: "Produtor Editorial",
    to: "Você",
    text: "Aprovação do envio no cartão, com escopo e riscos.",
  },
  {
    stage: 7,
    from: "Você",
    to: "Produtor Editorial",
    text: "Envio aprovado.",
  },
  {
    stage: 8,
    from: "Produtor Editorial",
    to: "Publicador do YouTube",
    text: "Subir pela API oficial, com o pacote conferido.",
  },
  {
    stage: 8,
    from: "Publicador do YouTube",
    to: "Produtor Editorial",
    text: "Envio concluído. Repost sobe sempre privado.",
  },
];

type Agent = { name: string; tag: string; avatar: string };

// Avatares gerados com o mesmo motor do OpenBot a partir dos perfis da equipe.
const agents: Agent[] = [
  {
    name: "Produtor Editorial",
    tag: "coordenação",
    avatar: avatarProdutor,
  },
  {
    name: "Verificador de Tendências",
    tag: "pauta",
    avatar: avatarTendencias,
  },
  {
    name: "Pesquisador de Notícias",
    tag: "fontes",
    avatar: avatarPesquisador,
  },
  {
    name: "Verificador de Fatos",
    tag: "checagem",
    avatar: avatarFatos,
  },
  {
    name: "Roteirista de Notícias",
    tag: "roteiro",
    avatar: avatarRoteirista,
  },
  {
    name: "Revisor Editorial",
    tag: "revisão",
    avatar: avatarRevisor,
  },
  {
    name: "Produtor de Mídia",
    tag: "mídia",
    avatar: avatarMidia,
  },
  {
    name: "Estrategista de Publicação",
    tag: "publicação",
    avatar: avatarEstrategista,
  },
  {
    name: "Publicador do YouTube",
    tag: "envio",
    avatar: avatarPublicador,
  },
];

const agentByName = new Map(agents.map((agent) => [agent.name, agent]));

const extraTags: Record<string, string> = {
  "Conferência técnica": "script",
  Você: "portão humano",
};

function agentTag(name: string) {
  return agentByName.get(name)?.tag ?? extraTags[name] ?? "agente";
}

function SpeakerAvatar({
  name,
  size = "md",
}: {
  name: string;
  size?: "sm" | "md";
}) {
  const box =
    size === "md" ? "h-11 w-11 rounded-[14px]" : "h-7 w-7 rounded-[9px]";
  const avatar = agentByName.get(name)?.avatar;
  if (avatar) {
    return (
      <span
        className={`flex shrink-0 items-center justify-center overflow-hidden ${box} ${
          name === "Produtor Editorial" ? "bg-[#181818]" : ""
        }`}
      >
        <img
          src={avatar}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="h-full w-full object-contain"
        />
      </span>
    );
  }
  const Icon = name === "Você" ? UserCheck : Gauge;
  return (
    <span
      className={`flex shrink-0 items-center justify-center ${box} ${
        name === "Você"
          ? "bg-[#f1e9dc] text-[#1d1d1d]"
          : "bg-white/[0.08] text-cyan-200 ring-1 ring-white/10"
      }`}
    >
      <Icon
        className={size === "md" ? "h-5 w-5" : "h-3.5 w-3.5"}
        aria-hidden="true"
      />
    </span>
  );
}

const BEAT_INTERVAL_MS = 1800;
// Abre com três falas e o cartão de aprovação do texto: bom para SSR e para quem prefere menos movimento.
const INITIAL_TICK = 5;

export function AgentFlowSimulation({ stages }: { stages: Stage[] }) {
  const [tick, setTick] = useState(INITIAL_TICK);
  const [playing, setPlaying] = useState(true);
  const [inView, setInView] = useState(true);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (query.matches) setPlaying(false);
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) setPlaying(false);
    };
    query.addEventListener("change", handleChange);
    return () => query.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    const node = panelRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? true),
      { threshold: 0.2 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !inView) return;
    const timer = window.setInterval(
      () => setTick((value) => value + 1),
      BEAT_INTERVAL_MS,
    );
    return () => window.clearInterval(timer);
  }, [playing, inView]);

  const total = beats.length;
  const currentIndex = ((tick % total) + total) % total;
  const current = beats[currentIndex];
  const next = beats[(currentIndex + 1) % total];
  const activeStage = current.stage;
  const activeStep = stages[activeStage];
  const visible = [tick, tick - 1, tick - 2, tick - 3]
    .filter((value) => value >= 0)
    .map((value) => ({
      key: value,
      beat: beats[value % total],
    }));

  return (
    <div
      ref={panelRef}
      className="mt-6 overflow-hidden rounded-2xl bg-[#1d1d1d] text-white shadow-sm ring-1 ring-black/10"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 pt-4 md:px-6">
        <div className="flex items-center gap-2.5">
          <FolderOpen className="h-4 w-4 shrink-0 text-cyan-300" aria-hidden="true" />
          <span className="text-sm font-medium text-white">
            Eventos em Foco
          </span>
          <span className="rounded-md border border-white/10 bg-white/[0.04] px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.12em] text-[#a3a3a3]">
            OpenBot
          </span>
        </div>
        <button
          type="button"
          onClick={() => setPlaying((value) => !value)}
          aria-label={
            playing
              ? "Pausar simulação do fluxo"
              : "Continuar simulação do fluxo"
          }
          className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3 text-xs font-medium text-white transition-colors hover:bg-white/[0.09] focus-visible:outline-cyan-300"
        >
          {playing ? (
            <Pause className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          {playing ? "Pausar" : "Continuar"}
        </button>
      </div>

      <div className="px-5 pb-5 pt-4 md:px-6">
        <h3 className="text-lg font-semibold tracking-tight text-white md:text-xl">
          A equipe em conversa
        </h3>
        <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[#a3a3a3]">
          Uma simulação de como os nove agentes trocam mensagens no OpenBot,
          com dois portões humanos no caminho.
        </p>

        <p className="sr-only">
          Simulação ilustrativa do fluxo: os agentes trocam mensagens entre
          pauta, dossiê, checagem, roteiro, revisão, aprovação humana do texto,
          mídia, pacote, conferência técnica, aprovação humana do envio e
          publicação pela API. O fluxo detalhado está no bloco Ver o papel de
          cada um dos nove agentes, logo abaixo.
        </p>

        <div aria-hidden="true" className="mt-4">
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs text-[#a3a3a3]">
            <span>
              <span className="font-medium text-white">
                Etapa 0{activeStage + 1} de 0{stages.length}
              </span>{" "}
              · {activeStep.title}
            </span>
            <span className="hidden text-[#8f8f8f] sm:inline">
              Simulação em loop
            </span>
          </div>
          <div className="mt-2 flex gap-1">
            {stages.map((_, index) => (
              <span
                key={index}
                className={`h-1 flex-1 rounded-full ${
                  index < activeStage
                    ? "bg-white/35"
                    : index === activeStage
                      ? "bg-cyan-300"
                      : "bg-white/10"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="mt-5 grid gap-6 border-t border-white/[0.08] pt-5 md:grid-cols-[minmax(0,1fr)_16rem] lg:grid-cols-[minmax(0,1fr)_17rem]">
          <div>
            <div
              aria-hidden="true"
              className="flex min-h-[260px] flex-col gap-1.5"
            >
              {visible.map(({ key, beat }, index) => {
                const isCurrent = index === 0;
                const gate = beat.from === "Você" || beat.to === "Você";
                return (
                  <div
                    key={key}
                    className={`animate-in fade-in duration-300 items-start gap-3 rounded-xl px-3 py-2.5 ${
                      index === 3 ? "hidden sm:flex" : "flex"
                    } ${isCurrent ? "bg-[#2c2c2c]" : ""}`}
                  >
                    <SpeakerAvatar name={beat.from} />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                        <p className="text-sm font-semibold leading-snug tracking-tight text-white">
                          {beat.from}
                        </p>
                        <span className="rounded-md bg-white/[0.08] px-1.5 py-0.5 text-[11px] font-medium leading-none text-[#a9a9a9]">
                          {agentTag(beat.from)}
                        </span>
                        <span className="ml-auto shrink-0 text-[11px] leading-none text-[#9a9a9a]">
                          etapa 0{beat.stage + 1}
                        </span>
                      </div>
                      <p className="mt-1 line-clamp-2 text-sm leading-snug text-[#b8b8b8]">
                        <span
                          className={
                            gate ? "text-cyan-300" : "text-[#9a9a9a]"
                          }
                        >
                          para {beat.to}:
                        </span>{" "}
                        <span
                          className={
                            isCurrent ? "text-[#d6d6d6]" : "text-[#a9a9a9]"
                          }
                        >
                          {beat.text}
                        </span>
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div
              aria-hidden="true"
              className="mt-3 flex min-h-[20px] items-center gap-2 text-xs text-[#9a9a9a]"
            >
              {playing ? (
                next.from === "Você" ? (
                  <>
                    <UserCheck
                      className="h-3.5 w-3.5 shrink-0 text-cyan-300"
                      aria-hidden="true"
                    />
                    <span>Próximo passo: sua aprovação no cartão</span>
                  </>
                ) : (
                  <span className="inline-flex flex-wrap items-center gap-x-1">
                    <span className="font-medium text-[#c7c7c7]">
                      {next.from}
                    </span>{" "}
                    está digitando
                    <span className="inline-flex items-center gap-0.5 pl-0.5">
                      <span className="h-1 w-1 animate-pulse rounded-full bg-[#a3a3a3]" />
                      <span className="h-1 w-1 animate-pulse rounded-full bg-[#a3a3a3] [animation-delay:150ms]" />
                      <span className="h-1 w-1 animate-pulse rounded-full bg-[#a3a3a3] [animation-delay:300ms]" />
                    </span>
                  </span>
                )
              ) : (
                <span>
                  Simulação pausada. Use &ldquo;Continuar&rdquo; para retomar.
                </span>
              )}
            </div>

            <p
              aria-hidden="true"
              className="mt-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8f8f8f] md:hidden"
            >
              Os nove agentes
            </p>
            <div aria-hidden="true" className="mt-2 flex flex-wrap gap-1.5 md:hidden">
              {agents.map((agent) => {
                const isSender = agent.name === current.from;
                const isRecipient = agent.name === current.to;
                return (
                  <span
                    key={agent.name}
                    title={agent.name}
                    className={`rounded-xl p-1 ${
                      isSender
                        ? "bg-white/[0.1] ring-1 ring-cyan-300/60"
                        : isRecipient
                          ? "bg-white/[0.05] ring-1 ring-white/15"
                          : "bg-white/[0.03]"
                    }`}
                  >
                    <SpeakerAvatar name={agent.name} />
                  </span>
                );
              })}
            </div>
          </div>

          <div className="hidden border-l border-white/[0.08] pl-5 md:block">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8f8f8f]">
              Os nove agentes
            </p>
            <ul aria-hidden="true" className="mt-2.5 space-y-0.5">
              {agents.map((agent) => {
                const isSender = agent.name === current.from;
                const isRecipient = agent.name === current.to;
                return (
                  <li
                    key={agent.name}
                    className={`flex items-center gap-2.5 rounded-lg px-2 py-1 transition-colors ${
                      isSender
                        ? "bg-white/[0.08] text-white"
                        : isRecipient
                          ? "bg-white/[0.04] text-white"
                          : "text-[#b5b5b5]"
                    }`}
                  >
                    <SpeakerAvatar name={agent.name} size="sm" />
                    <span className="min-w-0 flex-1 truncate text-xs font-medium">
                      {agent.name}
                    </span>
                    {isSender && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300"
                      />
                    )}
                    {!isSender && isRecipient && (
                      <ArrowRight
                        className="h-3 w-3 shrink-0 text-[#8f8f8f]"
                        aria-hidden="true"
                      />
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      <p className="border-t border-white/[0.08] px-5 py-3 text-xs leading-relaxed text-[#9a9a9a] md:px-6">
        Simulação ilustrativa: as falas resumem o fluxo documentado e não são
        mensagens reais nem tempos medidos. Os avatares seguem o estilo do
        OpenBot; o fluxo detalhado está no bloco Ver o papel de cada um dos
        nove agentes, logo abaixo.
      </p>
    </div>
  );
}
