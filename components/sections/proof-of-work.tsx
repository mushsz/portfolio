import { ArrowUpRight, Star } from "lucide-react";
import { GitHubIcon } from "@/components/ui/brand-icons";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { github, type GitHubStat } from "@/content/github";
import { profile } from "@/content/profile";
import { getGitHubSummary } from "@/lib/github";

const month = new Intl.DateTimeFormat("en", { month: "short", year: "numeric" });

export async function ProofOfWork() {
  const data = await getGitHubSummary();

  const stats: Record<GitHubStat, { label: string; value: React.ReactNode } | null> = {
    repositories: data && { label: "Public repositories", value: data.repositories },
    commits: data?.commits != null ? { label: "Public commits", value: data.commits } : null,
    stars: data && { label: "Stars", value: data.stars },
    languages: data?.languages.length
      ? { label: "Languages", value: data.languages.slice(0, 4).join(" · ") }
      : null,
  };
  const shown = github.stats.flatMap((key) => (stats[key] ? [{ key, ...stats[key] }] : []));

  return (
    <Section id="github" title="Proof of work" intro="Code is where ideas become real.">
      <Reveal className="flex flex-wrap items-center gap-x-6 gap-y-4">
        <ButtonLink href={profile.github} icon={<GitHubIcon className="size-4" />}>
          View GitHub
        </ButtonLink>
        <p className="font-mono text-xs text-subtle">
          {data ? "Live from" : "Find everything on"} github.com/{github.username}
        </p>
      </Reveal>

      {data ? (
        <>
          {shown.length > 0 && (
            <Reveal className="mt-12">
              <dl className="flex flex-col gap-px overflow-hidden rounded-2xl border border-line bg-line sm:flex-row">
                {shown.map(({ key, label, value }) => (
                  <div key={key} className={`bg-surface p-6 sm:p-7 ${key === "languages" ? "flex-[2]" : "flex-1"}`}>
                    <dt className="type-label text-subtle">{label}</dt>
                    <dd
                      className={`mt-4 ${key === "languages" ? "text-lg text-fg" : "type-display text-4xl"}`}
                    >
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          )}

          {github.note && (
            <Reveal>
              <p className="mt-6 max-w-xl text-sm leading-relaxed text-pretty text-muted">{github.note}</p>
            </Reveal>
          )}

          {data.featured.length > 0 && (
            <ul className="mt-6 grid gap-6 md:grid-cols-3">
              {data.featured.map((repo, index) => (
                <li key={repo.name}>
                  <Reveal delay={index * 0.06} className="h-full">
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition-colors duration-300 hover:border-line-strong hover:bg-raised"
                    >
                      <span className="flex items-start justify-between gap-4">
                        <span className="font-mono text-sm break-all text-fg">{repo.name}</span>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="size-4 shrink-0 text-subtle transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg"
                        />
                      </span>
                      {repo.description && (
                        <span className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted">
                          {repo.description}
                        </span>
                      )}
                      <span className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-6 font-mono text-[11px] text-subtle">
                        {repo.language && <span>{repo.language}</span>}
                        {repo.stargazers_count > 0 && (
                          <span className="inline-flex items-center gap-1">
                            <Star aria-hidden="true" className="size-3" />
                            {repo.stargazers_count}
                          </span>
                        )}
                        <span>Updated {month.format(new Date(repo.pushed_at))}</span>
                      </span>
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </Reveal>
                </li>
              ))}
            </ul>
          )}
        </>
      ) : (
        <p className="mt-12 max-w-md text-muted">
          Live repository stats couldn&apos;t be loaded right now. Everything is available on GitHub.
        </p>
      )}
    </Section>
  );
}
