import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { profile } from "@/content/profile";

export function About() {
  return (
    <Section id="about" title="A little about me">
      <Reveal className="grid lg:grid-cols-12">
        <div className="lg:col-span-7 lg:col-start-6">
          <p className="text-[length:clamp(1.35rem,2.4vw,1.85rem)] leading-snug font-medium tracking-tight text-pretty">
            I&apos;m a developer focused on building useful software and learning by shipping real
            products.
          </p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            My current focus is fullstack development, AI-powered applications and modern software
            engineering workflows.
          </p>
          <dl className="mt-10 space-y-3 text-sm">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
              <dt className="w-24 type-label text-subtle">Based in</dt>
              <dd className="inline-flex items-center gap-3 text-fg">
                <BrazilFlag />
                {profile.city}, {profile.country}
              </dd>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
              <dt className="w-24 type-label text-subtle">Languages</dt>
              <dd className="text-fg">{profile.languages.join(" · ")}</dd>
            </div>
          </dl>
        </div>
      </Reveal>
    </Section>
  );
}

// Drawn instead of the 🇧🇷 emoji, which Windows renders as the letters "BR".
function BrazilFlag() {
  return (
    <svg viewBox="0 0 20 14" aria-hidden="true" className="h-3.5 w-5 rounded-[2px]">
      <rect width="20" height="14" fill="#009c3b" />
      <path d="M10 1.6 18.2 7 10 12.4 1.8 7Z" fill="#ffdf00" />
      <circle cx="10" cy="7" r="3.2" fill="#002776" />
    </svg>
  );
}
