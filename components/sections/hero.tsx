import { ButtonLink } from "@/components/ui/button-link";
import { profile } from "@/content/profile";

const facts = [
  { label: "Atuação", value: profile.role },
  { label: "Agora", value: profile.status },
  { label: "Local", value: `${profile.city}, ${profile.country}` },
  { label: "Idiomas", value: profile.languages.join(", ") },
];

export function Hero() {
  return (
    <section id="top" className="pt-36 pb-20 sm:pt-44 sm:pb-28">
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-8">
          <h1 className="max-w-[22ch] text-[length:clamp(2rem,4.3vw,3.25rem)] leading-[1.12] font-medium tracking-[-0.03em] text-balance">
            <span className="sr-only">{profile.name}. </span>
            Desenvolvedor fullstack. Crio sistemas web, recursos com IA e automações personalizadas.
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-pretty text-muted">
            Faço sites e sistemas por projeto e uso IA como ferramenta de trabalho, revisando e testando o que ela
            produz.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <ButtonLink href={`mailto:${profile.email}`} variant="primary">
              Enviar e-mail
            </ButtonLink>
            <a href="#trabalhos" className="text-sm font-medium underline underline-offset-4 hover:text-muted">
              Ver trabalhos
            </a>
          </div>
        </div>

        <dl className="grid gap-6 border-t border-line pt-8 text-sm lg:col-span-4 lg:self-end lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="text-subtle">{fact.label}</dt>
              <dd className="mt-1 text-base">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
