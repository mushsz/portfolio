import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { education, experience } from "@/content/experience";

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="border-t border-line">
        {experience.map((item) => {
          const current = item.period.includes("Present");
          return (
            <li key={`${item.role}-${item.period}`} className="border-b border-line">
              <Reveal className="grid gap-4 py-9 md:grid-cols-12 md:items-baseline md:gap-8">
                <p className="flex items-center gap-2.5 font-mono text-sm text-subtle md:col-span-4">
                  {current && <span aria-hidden="true" className="size-1.5 rounded-full bg-pass" />}
                  {item.period}
                </p>
                <div className="md:col-span-8">
                  <h3 className="type-title text-xl sm:text-2xl">
                    {item.role}
                    {item.company && <span className="text-muted"> · {item.company}</span>}
                  </h3>
                  <p className="mt-3 leading-relaxed text-pretty text-muted">{item.description}</p>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>

      <h3 className="mt-20 type-label text-subtle">Education</h3>
      <ul className="mt-6 border-t border-line">
        {education.map((item) => (
          <li key={item.course} className="border-b border-line">
            <Reveal className="grid gap-2 py-6 md:grid-cols-12 md:items-baseline md:gap-8">
              <p className="font-mono text-sm text-subtle md:col-span-4">{item.status}</p>
              <p className="type-title text-lg md:col-span-8">
                {item.course}
                {item.school && <span className="text-muted"> · {item.school}</span>}
              </p>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
