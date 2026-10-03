import { GitHubIcon } from "@/components/ui/brand-icons";
import { ButtonLink } from "@/components/ui/button-link";
import { profile } from "@/content/profile";
import { CodeWindow } from "./code-window";

// Above the fold, so the entrance runs on CSS (no wait for JavaScript) and the headline never starts hidden.
export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-[clamp(6rem,13vh,8.5rem)] pb-20 sm:pb-28">
      <div className="wrap">
        <p className="inline-flex animate-rise items-center gap-2.5 rounded-full border border-line py-1.5 pr-3.5 pl-3 type-label text-muted">
          <span className="relative flex size-2">
            <span className="absolute inset-0 animate-ping-soft rounded-full bg-pass" />
            <span className="relative size-2 rounded-full bg-pass" />
          </span>
          {profile.status}
        </p>

        <h1 className="mt-8">
          <span className="block animate-rise text-base font-medium text-fg [animation-delay:60ms] sm:text-lg">
            {profile.name}
            <span className="sr-only"> — </span>
          </span>
          <span className="type-display mt-3 block text-[length:clamp(2.55rem,min(9.6vw,13vh),8.5rem)]">
            <span className="relative inline-block">
              <span
                aria-hidden="true"
                className="absolute -inset-x-[0.05em] inset-y-[0.03em] animate-sweep bg-select [animation-delay:250ms]"
              />
              <span className="relative text-[#dce7ff]">AI-assisted</span>
              <span
                aria-hidden="true"
                className="absolute inset-y-[0.08em] -right-[0.12em] w-[0.055em] animate-caret bg-ai"
              />
            </span>
            <span className="block">Fullstack</span>
            <span className="block">developer.</span>
          </span>
        </h1>

        <div className="mt-10 grid gap-14 sm:mt-12 lg:grid-cols-12 lg:gap-8">
          <div className="animate-rise [animation-delay:160ms] lg:col-span-5">
            <p className="max-w-md text-lg leading-relaxed text-muted">
              I build modern web applications, SaaS products and AI-powered solutions using
              AI-assisted development workflows.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="#work" variant="primary">
                View My Work
              </ButtonLink>
              <ButtonLink href={profile.github} icon={<GitHubIcon className="size-4" />}>
                GitHub
              </ButtonLink>
            </div>
            <p className="mt-10 font-mono text-xs tracking-wide text-subtle">
              React / TypeScript / Python / Node.js / AI
            </p>
          </div>

          <div className="animate-rise [animation-delay:260ms] lg:col-span-6 lg:col-start-7">
            <CodeWindow />
          </div>
        </div>
      </div>
    </section>
  );
}
