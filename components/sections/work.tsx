import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/button-link";
import { Section } from "@/components/ui/section";
import { featured, projects } from "@/content/projects";

const frame = "overflow-hidden rounded-lg border border-line-strong bg-surface";

export function Work() {
  return (
    <Section id="trabalhos" title="Trabalhos selecionados">
      <FeaturedProject />

      <ul className="mt-20 border-t border-line">
        {projects.map((project) => {
          const links = project.links.filter((link) => link.href);
          return (
            <li key={project.title} className="border-b border-line">
              <div className="grid gap-3 py-8 md:grid-cols-12 md:gap-8">
                <h3 className="type-title text-lg md:col-span-4">{project.title}</h3>
                <p className="leading-relaxed text-pretty text-muted md:col-span-5">{project.description}</p>
                <div className="flex flex-col gap-2 text-sm md:col-span-3 md:items-end">
                  {project.label && <p className="text-subtle">{project.label}</p>}
                  {links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 underline underline-offset-4 hover:text-muted"
                    >
                      {link.label}
                      <ArrowUpRight aria-hidden="true" className="size-3.5" />
                      <span className="sr-only">de {project.title} (abre em nova aba)</span>
                    </a>
                  ))}
                </div>
                {project.image && (
                  <figure className="mt-4 md:col-span-8 md:col-start-5 md:mt-2">
                    <div className={frame}>
                      <Image
                        src={project.image.src}
                        alt={project.image.alt}
                        width={1600}
                        height={900}
                        sizes="(min-width: 1152px) 725px, 100vw"
                        className="block h-auto w-full"
                      />
                    </div>
                    {project.image.caption && (
                      <figcaption className="mt-3 text-sm text-subtle">{project.image.caption}</figcaption>
                    )}
                  </figure>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

function FeaturedProject() {
  const host = new URL(featured.href).host;
  return (
    <article>
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <p className="text-sm text-subtle">Produto no ar</p>
          <h3 className="type-heading mt-3 text-[length:clamp(1.75rem,3.4vw,2.5rem)]">{featured.title}</h3>
          <p className="mt-4 max-w-md leading-relaxed text-pretty text-muted">{featured.description}</p>
          <div className="mt-8">
            <ButtonLink href={featured.href}>Visitar {host}</ButtonLink>
          </div>
        </div>

        <dl className="grid gap-6 text-sm lg:col-span-5 lg:col-start-8">
          <div>
            <dt className="text-subtle">Função</dt>
            <dd className="mt-1.5 text-base">{featured.role}</dd>
          </div>
          <div>
            <dt className="text-subtle">O que eu faço</dt>
            <dd className="mt-1.5 text-base leading-relaxed text-pretty text-muted">{featured.contribution}</dd>
          </div>
          <div>
            <dt className="text-subtle">Tecnologias</dt>
            <dd className="mt-1.5 text-base leading-relaxed text-muted">{featured.stack.join(", ")}</dd>
          </div>
        </dl>
      </div>

      <div className={`${frame} mt-12 sm:mt-14`}>
        <Image
          src={featured.image.src}
          alt={featured.image.alt}
          width={1600}
          height={900}
          sizes="(min-width: 1152px) 1088px, 100vw"
          className="block h-auto w-full"
        />
      </div>
    </article>
  );
}
