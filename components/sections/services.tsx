import { Section } from "@/components/ui/section";
import { Tilt } from "@/components/ui/tilt";
import { approach, services } from "@/content/services";

export function Services() {
  return (
    <Section id="servicos" title="O que eu faço" intro={approach}>
      <ul className="grid gap-6 md:grid-cols-3">
        {services.map((service) => (
          <li key={service.title} className="reveal">
            <Tilt className="h-full rounded-2xl border border-line bg-surface p-7 transition-colors duration-150 hover:border-line-strong">
              <h3 className="type-title text-xl">{service.title}</h3>
              <p className="mt-3 leading-relaxed text-pretty text-muted">{service.text}</p>
            </Tilt>
          </li>
        ))}
      </ul>
    </Section>
  );
}
