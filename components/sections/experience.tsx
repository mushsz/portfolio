import { Section } from "@/components/ui/section";
import { experience } from "@/content/experience";

// Resume rows: period on the left, role and company, then what the work was.
export function Experience() {
  return (
    <Section id="experiencia" title="Experiência">
      <ol className="border-t border-line">
        {experience.map((item) => (
          <li
            key={`${item.role}-${item.period}`}
            className="reveal grid gap-3 border-b border-line py-9 md:grid-cols-12 md:gap-8"
          >
            <p className="text-[15px] text-subtle tabular-nums md:col-span-3 md:pt-1">{item.period}</p>
            <h3 className="type-title text-xl md:col-span-4">
              {item.role}
              {item.company && <span className="mt-1 block text-base font-normal text-muted">{item.company}</span>}
            </h3>
            <ul className="grid list-disc gap-2 pl-5 leading-relaxed text-pretty text-muted marker:text-line-strong md:col-span-5">
              {item.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
