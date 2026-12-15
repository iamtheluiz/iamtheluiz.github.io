import { ProjectCard } from "./ProjectCard";
import { SectionHeading } from "./SectionHeading";
import { projects } from "../data/projects";

export function Projects() {
  const featured = projects.filter((project) => project.featured);
  const others = projects.filter((project) => !project.featured);

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="container max-w-5xl mx-auto border-t border-gray-100 py-14 md:py-20"
    >
      <SectionHeading
        id="projects-title"
        title="Projetos em destaque"
        description="Projetos autorais que mostram a base técnica em prática, do produto à pesquisa."
      />

      <div className="space-y-6">
        {featured.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {others.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}
