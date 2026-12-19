import cinemaisImage from "../assets/projects/cinemais.webp";
import ecosImage from "../assets/projects/ecos-de-hermes.webp";
import eventosLogo from "../assets/projects/eventos-em-foco.webp";
import ganttImage from "../assets/projects/gantt-organon.webp";
import hydroImage from "../assets/projects/hydro-registry.webp";
import poPokerImage from "../assets/projects/po-ui-poker.webp";
import taigaImage from "../assets/projects/taiga.webp";

export type ProjectLinkKind = "site" | "github" | "youtube" | "page";

export type ProjectLink = {
  label: string;
  href: string;
  kind: ProjectLinkKind;
  ariaLabel: string;
};

export type ProjectHighlight = {
  text: string;
  logo?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
};

export type Project = {
  slug: string;
  name: string;
  description: string;
  tags: string[];
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  imageFit: "cover" | "contain";
  featured: boolean;
  highlight?: ProjectHighlight;
  links: ProjectLink[];
};

export const projects: Project[] = [
  {
    slug: "po-ui-poker",
    name: "PO Poker",
    description:
      "Planning poker em tempo real com Angular, PO UI e Socket.IO: salas por link, votos ocultos até a revelação, acessibilidade AA/AAA e testes E2E. A demo gratuita pode levar alguns segundos para acordar.",
    tags: ["Angular", "PO UI", "Socket.IO", "TypeScript"],
    image: poPokerImage,
    imageAlt:
      "Tela inicial do PO Poker com o título “Menos achismo. Mais precisão.” e uma mesa de votação ao lado",
    imageWidth: 1200,
    imageHeight: 948,
    imageFit: "cover",
    featured: true,
    highlight: {
      text: "Projeto independente, não oficial do PO UI/TOTVS.",
    },
    links: [
      {
        label: "Abrir demo",
        href: "https://po-ui-poker.onrender.com/",
        kind: "site",
        ariaLabel:
          "Abrir demo do projeto PO Poker (pode levar alguns segundos para carregar)",
      },
      {
        label: "Repositório",
        href: "https://github.com/iamtheluiz/po-ui-poker",
        kind: "github",
        ariaLabel: "Acessar repositório do projeto PO Poker no GitHub",
      },
    ],
  },
  {
    slug: "ecos-de-hermes",
    name: "Ecos de Hermes",
    description:
      "Projeto autoral de tecnologia e comunicação: começou como gerador de Shorts de notícia e virou um sistema próprio de produção de vídeo-notícia, da pauta ao arquivo pronto para publicar, com IA e método editorial.",
    tags: ["TypeScript", "React", "Remotion", "Python", "IA"],
    image: ecosImage,
    imageAlt: "Símbolo do projeto Ecos de Hermes",
    imageWidth: 460,
    imageHeight: 460,
    imageFit: "contain",
    featured: true,
    highlight: {
      text: "15,1 mil inscritos e 7.440.849 visualizações no canal Eventos em Foco (página pública em 18/12/2026).",
      logo: {
        src: eventosLogo,
        alt: "Logo do canal Eventos em Foco",
        width: 120,
        height: 120,
      },
    },
    links: [
      {
        label: "Ver a história",
        href: "/ecos-de-hermes/",
        kind: "page",
        ariaLabel: "Ver a história do Ecos de Hermes",
      },
      {
        label: "Canal no YouTube",
        href: "https://www.youtube.com/@EventosEmFoco",
        kind: "youtube",
        ariaLabel: "Acessar canal Eventos em Foco no YouTube",
      },
    ],
  },
  {
    slug: "cinemais",
    name: "Cinemais",
    description:
      "Plataforma de gestão para cinemas e sessões de filmes, desenvolvida com React, TypeScript, Tailwind CSS e Express.",
    tags: ["TypeScript", "React", "Tailwind CSS", "Express"],
    image: cinemaisImage,
    imageAlt: "Tela inicial do projeto Cinemais, com painel de gestão de cinemas",
    imageWidth: 1200,
    imageHeight: 681,
    imageFit: "cover",
    featured: true,
    highlight: {
      text: "Projeto apresentado no 20º CONTECSI, na USP.",
    },
    links: [
      {
        label: "Site",
        href: "https://cinemais-admin.vercel.app/",
        kind: "site",
        ariaLabel: "Acessar site do projeto Cinemais",
      },
      {
        label: "Repositório",
        href: "https://github.com/iamtheluiz/cinemais-admin",
        kind: "github",
        ariaLabel: "Acessar repositório do projeto Cinemais",
      },
    ],
  },
  {
    slug: "gantt-organon",
    name: "Gantt Organon",
    description:
      "Site para criar cronogramas e exportá-los como imagem. Desenvolvido com React, TypeScript e Tailwind CSS.",
    tags: ["TypeScript", "React", "Tailwind CSS"],
    image: ganttImage,
    imageAlt: "Tela do Gantt Organon com cronograma e tarefas",
    imageWidth: 800,
    imageHeight: 450,
    imageFit: "cover",
    featured: false,
    links: [
      {
        label: "Site",
        href: "https://iamtheluiz.github.io/gantt-organon",
        kind: "site",
        ariaLabel: "Acessar site do projeto Gantt Organon",
      },
      {
        label: "Repositório",
        href: "https://github.com/iamtheluiz/gantt-organon",
        kind: "github",
        ariaLabel: "Acessar repositório do projeto Gantt Organon",
      },
    ],
  },
  {
    slug: "hydro-registry",
    name: "Hydro Registry",
    description:
      "Site para cadastrar registros e hidrantes em um mapa interativo. Desenvolvido com React e Firebase.",
    tags: ["TypeScript", "React", "Firebase"],
    image: hydroImage,
    imageAlt: "Tela inicial do Hydro Registry com mapa interativo",
    imageWidth: 800,
    imageHeight: 450,
    imageFit: "cover",
    featured: false,
    links: [
      {
        label: "Site",
        href: "https://hydro-register.web.app/",
        kind: "site",
        ariaLabel: "Acessar site do projeto Hydro Registry",
      },
      {
        label: "Repositório",
        href: "https://github.com/iamtheluiz/hydro-registry",
        kind: "github",
        ariaLabel: "Acessar repositório do projeto Hydro Registry",
      },
    ],
  },
  {
    slug: "taiga",
    name: "Taiga",
    description:
      "Aplicativo de reconhecimento de voz que executa comandos cadastrados, criado com React, Electron, .NET e TypeScript.",
    tags: ["TypeScript", "Electron", "React", "C#"],
    image: taigaImage,
    imageAlt: "Tela do Taiga com lista de comandos de voz",
    imageWidth: 800,
    imageHeight: 509,
    imageFit: "cover",
    featured: false,
    links: [
      {
        label: "Repositório",
        href: "https://github.com/iamtheluiz/taiga",
        kind: "github",
        ariaLabel: "Acessar repositório do projeto Taiga",
      },
    ],
  },
];
