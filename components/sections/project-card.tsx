import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Tags } from "@/components/ui/tags";
import type { Project } from "@/content/projects";
import { Mockup } from "./mockups";

export function ProjectCard({ project }: { project: Project }) {
  const links = project.links.filter((link) => link.href);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface transition-colors duration-300 hover:border-line-strong">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-canvas">
        <div className="absolute inset-0 transition-transform duration-700 ease-out-expo group-hover:scale-[1.025]">
          {project.image ? (
            <Image
              src={project.image.src}
              alt={project.image.alt}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          ) : (
            <Mockup kind={project.mockup} />
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-7 sm:p-8">
        {project.label && <p className="mb-3 type-label text-subtle">{project.label}</p>}
        <h3 className="type-title text-xl sm:text-2xl">{project.title}</h3>
        <p className="mt-3 leading-relaxed text-pretty text-muted">{project.description}</p>
        {project.stack.length > 0 && <Tags items={project.stack} className="mt-6" />}

        {links.length > 0 && (
          <ul className="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-8 text-sm">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group/link inline-flex items-center gap-1 text-fg underline-offset-4 hover:underline"
                >
                  {link.label}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-3.5 text-subtle transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                  />
                  <span className="sr-only">
                    for {project.title} (opens in a new tab)
                  </span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
