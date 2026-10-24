import { profile } from "@/content/profile";
import { ButtonLink } from "@/components/ui/button-link";
import { CopyEmail } from "./copy-email";

const links = [
  { label: "LinkedIn", href: profile.linkedin },
  { label: "GitHub", href: profile.github },
];

export function Contact() {
  return (
    <section id="contato" aria-labelledby="contato-title" className="border-t border-line py-24 sm:py-28">
      <div className="wrap">
        <h2 id="contato-title" className="type-heading max-w-xl text-[length:clamp(2rem,4.2vw,3rem)]">
          Vamos conversar sobre o seu projeto.
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted">
          Aplicação web, recurso com IA ou automação sob medida: me conte o que você precisa.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <ButtonLink href={`mailto:${profile.email}`} variant="primary">
            Enviar e-mail
          </ButtonLink>
          <CopyEmail email={profile.email} />
          <span className="ml-1 text-sm text-subtle">{profile.email}</span>
        </div>

        <ul className="mt-8 flex gap-6 text-sm">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-4 hover:text-muted"
              >
                {link.label}
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
