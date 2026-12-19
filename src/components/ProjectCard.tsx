import { ArrowRight, Github, Globe, Youtube } from "lucide-react";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";
import type { Project, ProjectLinkKind } from "../data/projects";

const linkIcons = {
  site: Globe,
  github: Github,
  youtube: Youtube,
  page: ArrowRight,
} satisfies Record<ProjectLinkKind, typeof Globe>;

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const featured = project.featured;

  return (
    <article
      className={cn(
        "flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-sm",
        featured && "lg:grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]",
      )}
    >
      <div
        className={cn(
          "relative aspect-[16/10] overflow-hidden border-b",
          featured && "lg:aspect-auto lg:min-h-[320px] lg:border-b-0 lg:border-r",
          project.imageFit === "contain" ? "bg-black" : "bg-gray-50",
        )}
      >
        <img
          src={project.image}
          alt={project.imageAlt}
          width={project.imageWidth}
          height={project.imageHeight}
          loading="lazy"
          decoding="async"
          className={cn(
            "absolute inset-0 h-full w-full",
            project.imageFit === "contain"
              ? "object-contain"
              : "object-cover object-top",
          )}
        />
      </div>

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <h3 className="text-xl font-semibold tracking-tight text-slate-950 lg:text-2xl">
          {project.name}
        </h3>

        <ul className="mt-3 flex flex-wrap gap-2" aria-label="Tecnologias">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-gray-200/80 bg-gray-50 px-2.5 py-1 text-xs font-medium text-gray-600"
            >
              {tag}
            </li>
          ))}
        </ul>

        <p className="mt-4 text-[15px] leading-relaxed text-gray-600">
          {project.description}
        </p>

        {project.highlight && (
          <div className="mt-5 flex items-center gap-3 rounded-xl border border-gray-200/80 bg-gray-50/80 p-3.5 text-sm leading-snug text-gray-700">
            {project.highlight.logo && (
              <img
                src={project.highlight.logo.src}
                alt={project.highlight.logo.alt}
                width={project.highlight.logo.width}
                height={project.highlight.logo.height}
                loading="lazy"
                decoding="async"
                className="h-9 w-9 shrink-0 rounded-full object-cover"
              />
            )}
            <p>{project.highlight.text}</p>
          </div>
        )}

        <div
          className={cn(
            "mt-auto flex flex-wrap gap-3 pt-6",
            !featured && "grid grid-cols-1",
          )}
        >
          {project.links.map((link, index) => {
            const Icon = linkIcons[link.kind];
            const isPrimary = featured && index === 0;
            const isExternal = link.kind !== "page";

            return (
              <Button
                key={link.href}
                asChild
                variant={isPrimary ? "default" : "outline"}
                className={featured ? "h-10 px-5" : "w-full"}
              >
                <a
                  href={link.href}
                  {...(isExternal
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  aria-label={link.ariaLabel}
                >
                  <Icon aria-hidden="true" />
                  {link.label}
                </a>
              </Button>
            );
          })}
        </div>
      </div>
    </article>
  );
}
