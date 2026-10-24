import { Section } from "@/components/ui/section";
import { approach, services } from "@/content/services";

export function Services() {
  return (
    <Section id="servicos" title="O que eu faço" intro={approach}>
      <ul className="grid gap-10 md:grid-cols-3 md:gap-8">
        {services.map((service) => (
          <li key={service.title} className="border-t border-fg pt-5">
            <h3 className="type-title text-lg">{service.title}</h3>
            <p className="mt-3 leading-relaxed text-pretty text-muted">{service.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
