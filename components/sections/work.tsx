import Image from "next/image";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { Tags } from "@/components/ui/tags";
import { featured, projects } from "@/content/projects";
import { ProjectCard } from "./project-card";

export function Work() {
  return (
    <Section
      id="work"
      title="Selected work"
      intro="A selection of products, experiments and applications I've built."
    >
      <Reveal>
        <FeaturedProject />
      </Reveal>
      <ul className="mt-6 grid gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <li key={project.title}>
            <Reveal delay={(index % 2) * 0.08} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function FeaturedProject() {
  const host = new URL(featured.href).host;
  return (
    <article className="group relative overflow-hidden rounded-3xl border border-line bg-surface transition-colors duration-300 hover:border-line-strong">
      <div className="grid lg:grid-cols-12">
        <div className="relative z-10 flex flex-col p-7 sm:p-10 lg:col-span-5 lg:py-12">
          <p className="flex items-center gap-3 type-label text-muted">
            <span className="flex items-center gap-2 text-pass">
              <span className="size-1.5 rounded-full bg-pass" />
              Live
            </span>
            <span aria-hidden="true" className="h-3 w-px bg-line-strong" />
            Featured product
          </p>
          <h3 className="mt-8 type-display text-[length:clamp(2.4rem,4.6vw,3.6rem)]">{featured.title}</h3>
          <p className="mt-5 max-w-md leading-relaxed text-muted">{featured.description}</p>

          <dl className="mt-8 grid gap-5 border-t border-line pt-8 text-sm">
            <div>
              <dt className="type-label text-subtle">Role</dt>
              <dd className="mt-2 text-fg">{featured.role}</dd>
            </div>
            <div>
              <dt className="type-label text-subtle">What I do</dt>
              <dd className="mt-2 max-w-md leading-relaxed text-muted">{featured.contribution}</dd>
            </div>
          </dl>

          <Tags items={featured.stack} className="mt-8" />
          <div className="mt-10">
            <ButtonLink href={featured.href}>Visit {host}</ButtonLink>
          </div>
        </div>

        <div className="relative px-5 sm:px-10 lg:col-span-7 lg:px-0">
          <div className="transition-transform duration-700 ease-out-expo group-hover:-translate-y-2 lg:absolute lg:top-12 lg:left-0 lg:w-[128%]">
            <div className="overflow-hidden rounded-t-xl border border-b-0 border-line-strong bg-raised shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)] lg:rounded-xl lg:border-b">
              <div className="flex h-9 items-center gap-1.5 border-b border-line-strong px-3.5">
                <span className="size-2 rounded-full bg-line-strong" />
                <span className="size-2 rounded-full bg-line-strong" />
                <span className="size-2 rounded-full bg-line-strong" />
                <span className="ml-4 truncate font-mono text-[11px] text-subtle">{host}/dashboard</span>
              </div>
              <Image
                src={featured.image.src}
                alt={featured.image.alt}
                width={1600}
                height={900}
                sizes="(min-width: 1024px) 900px, 100vw"
                className="block h-auto w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
