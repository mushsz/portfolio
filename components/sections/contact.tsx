import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { Tilt } from "@/components/ui/tilt";
import { profile } from "@/content/profile";
import { CopyEmail } from "./copy-email";

const links = [
  { label: "LinkedIn", href: profile.linkedin },
  { label: "GitHub", href: profile.github },
];

export function Contact() {
  return (
    <section id="contato" aria-labelledby="contato-title" className="py-24 sm:py-32">
      <div className="wrap">
        {/* The reveal sits on a wrapper: its animation would otherwise replace the tilt's transform. */}
        <div className="reveal">
          {/* The block leans toward the pointer; on hover, the heading and text rise off it (buttons stay put under the mouse). */}
          <Tilt className="rounded-3xl bg-fg p-8 text-canvas sm:p-14" max={4}>
            <h2
              id="contato-title"
              className="depth type-heading text-[length:clamp(2.5rem,5.5vw,4.5rem)] [--depth:40px]"
            >
              Vamos conversar?
            </h2>
            <p className="depth mt-6 max-w-xl text-lg leading-relaxed text-pretty opacity-75 [--depth:20px]">
              Para projetos de aplicações web, integração de IA ou automação de processos, envie uma mensagem por e-mail ou LinkedIn.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <ButtonLink href={`mailto:${profile.email}`} variant="inverse">
                Enviar e-mail
              </ButtonLink>
              <CopyEmail email={profile.email} />
              <span className="ml-1 break-all opacity-75">{profile.email}</span>
            </div>

            <ul className="mt-8 flex gap-6">
              {links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-medium opacity-75 transition-opacity hover:opacity-100"
                  >
                    {link.label}
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                    <span className="sr-only"> (abre em nova aba)</span>
                  </a>
                </li>
              ))}
            </ul>
          </Tilt>
        </div>
      </div>
    </section>
  );
}
