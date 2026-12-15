import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const links = [
  { href: "#home", label: "Início" },
  { href: "#experience", label: "Experiência" },
  { href: "#po-ui", label: "PO UI" },
  { href: "#projects", label: "Projetos" },
  { href: "#education", label: "Formação" },
  { href: "#certification", label: "Certificações" },
  { href: "#contact", label: "Contato" },
];

export function Navigation() {
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const handlePointerDown = (event: MouseEvent) => {
      if (
        navRef.current &&
        !navRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, [open]);

  return (
    <nav
      ref={navRef}
      aria-label="Navegação principal"
      className="sticky top-0 z-50 w-full border-b border-gray-200/80 bg-background/85 backdrop-blur"
    >
      <div className="container max-w-5xl mx-auto flex h-16 items-center justify-between">
        <a
          href="#home"
          className="text-lg font-bold tracking-tight text-slate-950"
          onClick={() => setOpen(false)}
        >
          Luiz Gustavo
        </a>

        <ul className="hidden items-center gap-6 md:flex lg:gap-7">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-gray-600 transition-colors hover:text-slate-950"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          ref={menuButtonRef}
          type="button"
          aria-label={
            open ? "Fechar menu de navegação" : "Abrir menu de navegação"
          }
          aria-expanded={open}
          aria-controls="mobile-navigation"
          className="inline-flex items-center justify-center rounded-md p-2 text-gray-600 transition-colors hover:bg-gray-100 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 md:hidden"
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <div
          id="mobile-navigation"
          className="border-t border-gray-200/80 bg-background md:hidden"
        >
          <ul className="container max-w-5xl mx-auto flex flex-col py-2">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block border-b border-gray-100 py-3 text-sm font-medium text-gray-600 transition-colors last:border-b-0 hover:text-slate-950"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
