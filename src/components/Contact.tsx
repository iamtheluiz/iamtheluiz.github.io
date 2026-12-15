import { FileDown, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "./ui/button";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="container max-w-5xl mx-auto py-12 md:py-20"
    >
      <div className="rounded-2xl bg-slate-950 px-6 py-10 text-white md:px-12 md:py-14">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
          Contato
        </p>
        <h2
          id="contact-title"
          className="mt-3 text-3xl font-bold tracking-tight md:text-4xl"
        >
          Vamos conversar?
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg">
          Estou em São Paulo, com preferência por trabalho remoto, e tenho
          inglês para leitura e escuta, nível C2 (EF SET 72/100). Você pode
          falar comigo por email ou me encontrar no LinkedIn e no GitHub.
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
            <a
              href="https://www.linkedin.com/in/luiz-gustavo-da-silva-vasconcellos/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin aria-hidden="true" />
              LinkedIn
            </a>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
          >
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
    </section>
  );
}
