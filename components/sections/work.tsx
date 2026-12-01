import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Section } from "@/components/ui/section";
import { Tilt } from "@/components/ui/tilt";
import { projects, type Project } from "@/content/projects";

export function Work() {
  return (
    <Section
      id="trabalhos"
      title="Projetos"
      intro="Produto em produção, projetos para clientes e projetos autorais."
    >
      {/* On two columns, each card swings in from its own side. */}
      <ul className="grid gap-x-7 gap-y-16 md:grid-cols-2 md:[&>li:nth-child(odd)]:[--reveal-ry:16deg] md:[&>li:nth-child(even)]:[--reveal-ry:-16deg]">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </ul>
    </Section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const links = project.links.filter((link) => link.href);
  return (
    <li className="group reveal">
      {/* The frame leans toward the pointer; the screenshot (or stack panel) floats above it. */}
      <Tilt className="relative aspect-[16/11] rounded-2xl bg-raised" max={5}>
        {project.image ? (
          <div className="lift absolute inset-x-[7%] top-[9%] overflow-hidden rounded-[10px] shadow-[0_0_0_1px_rgb(0_0_0/0.06),0_24px_50px_-24px_rgb(0_0_0/0.45)]">
            <Image
              src={project.image.src}
              alt={project.image.alt}
              width={1600}
              height={900}
              sizes="(min-width: 1200px) 480px, (min-width: 768px) 42vw, 86vw"
              className="block h-auto w-full"
            />
          </div>
        ) : (
          project.stack && (
            <div className="lift absolute inset-x-[7%] top-[9%] bottom-[9%] flex flex-col rounded-[10px] bg-surface p-6 shadow-[0_0_0_1px_rgb(0_0_0/0.06),0_24px_50px_-24px_rgb(0_0_0/0.35)] sm:p-8">
              <p className="text-sm text-subtle">Construído com</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <li key={item} className="rounded-full border border-line px-3 py-1 text-sm">
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-auto text-sm text-subtle">Prints reais em breve.</p>
            </div>
          )
        )}
      </Tilt>

      <h3 className="type-title mt-6 text-2xl">{project.title}</h3>
      <p className="mt-1 text-[15px] text-subtle">{project.label}</p>
      <p className="mt-3 leading-relaxed text-pretty">{project.description}</p>
      {project.image && project.stack && (
        <p className="mt-3 text-sm leading-relaxed text-muted">{project.stack.join(" · ")}</p>
      )}
      {project.image?.caption && <p className="mt-2 text-[13px] text-subtle">{project.image.caption}</p>}
      {links.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-5">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[15px] font-medium underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-fg"
            >
              {link.label}
              <ArrowUpRight aria-hidden="true" className="size-4" />
              <span className="sr-only">de {project.title} (abre em nova aba)</span>
            </a>
          ))}
        </div>
      )}
    </li>
  );
}
