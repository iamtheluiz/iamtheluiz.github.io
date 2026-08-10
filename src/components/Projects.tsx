import { Github, Globe, Youtube } from "lucide-react";
import { Button } from "./ui/button";
import ecosDeHermesLogo from "../assets/ecos-de-hermes-logo.png";

const eventosEmFocoChannelLogo = "https://yt3.googleusercontent.com/XdUI2_Yajp_iUdczRxPQpzHKxijSWokj2R7mNfgG7X_ozA9kjAwa47ulAHvHjfGSmbhHiuNX4g=s480-c-k-c0x00ffffff-no-rj";

export function Projects() {
	return (

		<section id="projects" className="container max-w-5xl mx-auto py-6 md:py-8 lg:py-10">
			<h2 className="font-bold text-3xl md:text-5xl mb-12">Meus Projetos</h2>
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-4 lg:gap-6">
				<div className="rounded-lg border bg-card text-card-foreground shadow-sm flex flex-col lg:flex-row">
					<div className="w-full lg:w-1/3 p-2 flex items-center">
						<img alt="Logo do projeto Ecos de Hermes" loading="lazy" decoding="async" data-nimg="1" className="w-80 min-w-full rounded-md object-cover" src={ecosDeHermesLogo} />
					</div>
					<div className="w-full lg:w-2/3">
						<div className="flex flex-col space-y-1.5 p-6">
							<h3 className="text-2xl font-semibold leading-none tracking-tight">🔊 Ecos de Hermes</h3>
							<div className="flex flex-wrap gap-2">
								<div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80">TypeScript</div>
								<div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80">React</div>
								<div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80">Remotion</div>
								<div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80">Inteligência Artificial</div>
							</div>
						</div>
						<div className="p-6 pt-0">
							<p className="text-sm text-muted-foreground">Projeto autoral dedicado à criação de vídeos curtos e impactantes com foco em notícias internacionais, geopolítica, economia e finanças globais. Utiliza TypeScript, React Remotion e inteligência artificial para aliar fatos da atualidade, narrativa concisa e apelo visual.</p>
						</div>
						<div className="p-6 pt-0 flex items-center gap-3">
							<img src={eventosEmFocoChannelLogo} alt="Logo do canal Eventos em Foco" className="w-12 h-12 rounded-full" loading="lazy" decoding="async" />
							<div>
								<p className="text-sm font-medium">Eventos em Foco</p>
								<p className="text-xs text-muted-foreground">Canal no YouTube com mais de 14 mil inscritos e 6 milhões de visualizações.</p>
							</div>
						</div>
						<div className="flex items-center p-6 pt-0">
							<div className="grid grid-cols-2 w-full gap-3">
								<a target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/@EventosEmFoco" style={{ textDecoration: 'underline' }}>
									<Button size="default" variant="outline" className="w-full col-span-2" aria-label="Acessar canal Eventos em Foco no YouTube">
										<Youtube />
										Canal no YouTube
									</Button>
								</a>
							</div>
						</div>
					</div>
				</div>
				<div className="rounded-lg border bg-card text-card-foreground shadow-sm flex flex-col lg:flex-row">
					<div className="w-full lg:w-1/3 p-2 flex items-center">
						<img alt="Screenshot do projeto Gantt Organon" loading="lazy" decoding="async" data-nimg="1" className="w-80 min-w-full rounded-md object-cover" src="https://raw.githubusercontent.com/iamtheluiz/gantt-organon/main/docs/screenshots/project.png" />
					</div>
					<div className="w-full lg:w-2/3">
						<div className="flex flex-col space-y-1.5 p-6">
							<h3 className="text-2xl font-semibold leading-none tracking-tight">📅 Gantt Organon</h3>
							<div className="flex flex-wrap gap-2">
								<div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80">Typescript</div>
								<div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80">React</div>
								<div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80">Tailwind CSS</div>
							</div>
						</div>
						<div className="p-6 pt-0">
							<p className="text-sm text-muted-foreground">Esse é um Website para ajudar na criação de cronogramas e o exportar como uma imagem. Desenvolvido com React.</p>
						</div>
						<div className="flex items-center p-6 pt-0">
							<div className="grid grid-cols-2 w-full gap-3">
								<a target="_blank" rel="noopener noreferrer" href="https://iamtheluiz.github.io/gantt-organon" style={{ textDecoration: 'underline' }}>
									<Button size="default" variant="outline" className="w-full" aria-label="Acessar Website do projeto Gantt Organon">
										<Globe />
										Website
									</Button>
								</a>
								<a target="_blank" rel="noopener noreferrer" href="https://github.com/iamtheluiz/gantt-organon" style={{ textDecoration: 'underline' }}>
									<Button size="default" variant="outline" className="w-full" aria-label="Acessar repositório do projeto Gantt Organon">
										<Github />
										Repositório
									</Button>
								</a>
							</div>
						</div>
					</div>
				</div>
				<div className="rounded-lg border bg-card text-card-foreground shadow-sm flex flex-col lg:flex-row">
					<div className="w-full lg:w-1/3 p-2 flex items-center">
						<img alt="Screenshot do projeto Hydro Registry" loading="lazy" decoding="async" data-nimg="2" className="w-80 min-w-full rounded-md object-cover" src="https://raw.githubusercontent.com/iamtheluiz/hydro-registry/main/.github/home.png" />
					</div>
					<div className="w-full lg:w-2/3">
						<div className="flex flex-col space-y-1.5 p-6">
							<h3 className="text-2xl font-semibold leading-none tracking-tight">🗺️ Hydro Registry</h3>
							<div className="flex flex-wrap gap-2">
								<div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80">Typescript</div>
								<div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80">React</div>
								<div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80">Firebase</div>
							</div>
						</div>
						<div className="p-6 pt-0">
							<p className="text-sm text-muted-foreground">Site para cadastrar registros e hidrantes em um mapa interativo. Desenvolvido com React e Firebase.</p>
						</div>
						<div className="flex items-center p-6 pt-0">
							<div className="grid grid-cols-2 w-full gap-3">
								<a target="_blank" rel="noopener noreferrer" href="https://hydro-register.web.app/" style={{ textDecoration: 'underline' }}>
									<Button size="default" variant="outline" className="w-full" aria-label="Acessar Website do projeto Hydro Registry">
										<Globe />
										Website
									</Button>
								</a>
								<a target="_blank" rel="noopener noreferrer" href="https://github.com/iamtheluiz/hydro-registry" style={{ textDecoration: 'underline' }}>
									<Button size="default" variant="outline" className="w-full" aria-label="Acessar repositório do projeto Hydro Registry">
										<Github />
										Repositório
									</Button>
								</a>
							</div>
						</div>
					</div>
				</div>
				<div className="rounded-lg border bg-card text-card-foreground shadow-sm flex flex-col lg:flex-row">
					<div className="w-full lg:w-1/3 p-2 flex items-center">
						<img alt="Screenshot do projeto Cinemais Admin" loading="lazy" decoding="async" data-nimg="1" className="w-80 min-w-full rounded-md object-cover" src="https://raw.githubusercontent.com/iamtheluiz/cinemais-admin/main/docs/screenshots/index.png" />
					</div>
					<div className="w-full lg:w-2/3">
						<div className="flex flex-col space-y-1.5 p-6">
							<h3 className="text-2xl font-semibold leading-none tracking-tight">📽️ Cinemais</h3>
							<div className="flex flex-wrap gap-2">
								<div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80">Typescript</div>
								<div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80">React</div>
								<div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80">TailwindCSS</div>
								<div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80">Express</div>
							</div>
						</div>
						<div className="p-6 pt-0">
							<p className="text-sm text-muted-foreground">Gerencie cinemas e sessões de filmes de modo prático e digital.</p>
						</div>
						<div className="flex items-center p-6 pt-0">
							<div className="grid grid-cols-2 w-full gap-3">
								<a target="_blank" rel="noopener noreferrer" href="https://cinemais-admin.vercel.app/" style={{ textDecoration: 'underline' }}>
									<Button size="default" variant="outline" className="w-full" aria-label="Acessar Website do projeto Cinemais">
										<Globe />
										Website
									</Button>
								</a>
								<a target="_blank" rel="noopener noreferrer" href="https://github.com/iamtheluiz/cinemais-admin" style={{ textDecoration: 'underline' }}>
									<Button size="default" variant="outline" className="w-full" aria-label="Acessar repositório do projeto Cinemais">
										<Github />
										Repositório
									</Button>
								</a>
							</div>
						</div>
					</div>
				</div>
				<div className="rounded-lg border bg-card text-card-foreground shadow-sm flex flex-col lg:flex-row">
					<div className="w-full lg:w-1/3 p-2 flex items-center">
						<img alt="Screenshot do projeto Taiga" loading="lazy" decoding="async" data-nimg="1" className="w-80 min-w-full rounded-md object-cover" src="https://raw.githubusercontent.com/iamtheluiz/taiga/master/.github/taiga.png" />
					</div>
					<div className="w-full lg:w-2/3">
						<div className="flex flex-col space-y-1.5 p-6">
							<h3 className="text-2xl font-semibold leading-none tracking-tight">🐯 Taiga</h3>
							<div className="flex flex-wrap gap-2">
								<div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80">Typescript</div>
								<div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80">Electron</div>
								<div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80">React</div>
								<div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80">C#</div>
							</div>
						</div>
						<div className="p-6 pt-0">
							<p className="text-sm text-muted-foreground">Taiga is a speech recognition app that executes registered voice commands. Created with React, Electron, DotNet and Typescript.</p>
						</div>
						<div className="flex items-center p-6 pt-0">
							<div className="grid grid-cols-2 w-full gap-3">
								<a target="_blank" rel="noopener noreferrer" href="https://github.com/iamtheluiz/taiga" style={{ textDecoration: 'underline' }}>
									<Button size="default" variant="outline" className="w-full" aria-label="Acessar Website do projeto Taiga">
										<Globe />
										Website
									</Button>
								</a>
								<a target="_blank" rel="noopener noreferrer" href="https://github.com/iamtheluiz/taiga" style={{ textDecoration: 'underline' }}>
									<Button size="default" variant="outline" className="w-full" aria-label="Acessar repositório do projeto Taiga">
										<Github />
										Repositório
									</Button>
								</a>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}