import { Certification } from "./components/Certification";
import { Contact } from "./components/Contact";
import { Education } from "./components/Education";
import { Intro } from "./components/Intro";
import { Navigation } from "./components/Navigation";
import { PoUiShowcase } from "./components/PoUiShowcase";
import { Projects } from "./components/Projects";
import { Work } from "./components/Work";

const footerLinks = [
  { href: "#home", label: "Início" },
  { href: "#experience", label: "Experiência" },
  { href: "#po-ui", label: "PO UI" },
  { href: "#projects", label: "Projetos" },
  { href: "#contact", label: "Contato" },
];

function App() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-slate-950 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Pular para o conteúdo
      </a>

      <Navigation />

      <main id="main-content">
        <Intro />
        <Work />
        <PoUiShowcase />
        <Projects />
        <Education />
        <Certification />
        <Contact />
      </main>

      <footer className="border-t border-gray-200/80">
        <div className="container max-w-5xl mx-auto flex flex-col gap-4 py-8 text-sm text-gray-500 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} Luiz Gustavo · Engenheiro de Plataforma
            e Developer Experience
          </p>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="transition-colors hover:text-slate-950"
                >
                  {link.label}
                </a>
              </li>
            ))}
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

export default App;
