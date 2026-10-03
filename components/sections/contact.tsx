import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/brand-icons";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { profile } from "@/content/profile";
import { CopyEmail } from "./copy-email";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line py-28 sm:py-40">
      <div className="wrap">
        <Reveal>
          <h2 id="contact-title" className="type-display text-[length:clamp(2.6rem,9.4vw,8.5rem)]">
            Let&apos;s build
            <span className="block">
              something.
              <span
                aria-hidden="true"
                className="ml-[0.06em] inline-block h-[0.78em] w-[0.055em] animate-blink bg-ai align-baseline"
              />
            </span>
          </h2>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-pretty text-muted">
            Have a project, opportunity or idea? Let&apos;s talk.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <ButtonLink href={`mailto:${profile.email}`} variant="primary" icon={<Mail aria-hidden="true" className="size-4" />}>
              Email
            </ButtonLink>
            <CopyEmail email={profile.email} />
            <ButtonLink href={profile.linkedin} icon={<LinkedInIcon className="size-4" />}>
              LinkedIn
            </ButtonLink>
            <ButtonLink href={profile.github} icon={<GitHubIcon className="size-4" />}>
              GitHub
            </ButtonLink>
          </div>

          <p className="mt-14 flex items-start gap-2.5 text-sm leading-6 text-muted">
            <span aria-hidden="true" className="mt-[9px] size-1.5 shrink-0 rounded-full bg-pass" />
            {profile.status}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
