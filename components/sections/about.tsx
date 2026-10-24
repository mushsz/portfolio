import { Section } from "@/components/ui/section";
import { education, experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { stack } from "@/content/stack";

// Label on the left, content on the right: one row per topic.
function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-4 border-t border-line py-8 md:grid-cols-12 md:gap-8">
      <h3 className="text-sm text-subtle md:col-span-3">{label}</h3>
      <div className="md:col-span-9">{children}</div>
    </div>
  );
}

export function About() {
  return (
    <Section id="sobre" title="Sobre">
      <div className="border-b border-line">
        <Row label="Perfil">
          <p className="max-w-2xl text-[length:clamp(1.2rem,2vw,1.5rem)] leading-snug font-medium tracking-tight text-pretty">
            {profile.bio.join(" ")}
          </p>
        </Row>

        <Row label="Experiência">
          <ol className="grid gap-8">
            {experience.map((item) => (
              <li key={`${item.role}-${item.period}`}>
                <p className="text-sm text-subtle tabular-nums">{item.period}</p>
                <h4 className="type-title mt-1.5 text-lg">
                  {item.role}
                  {item.company && <span className="font-normal text-muted"> · {item.company}</span>}
                </h4>
                <p className="mt-2 max-w-2xl leading-relaxed text-pretty text-muted">{item.description}</p>
              </li>
            ))}
          </ol>
        </Row>

        <Row label="Formação">
          <ul className="grid gap-3">
            {education.map((item) => (
              <li key={item.course} className="flex flex-wrap justify-between gap-x-6 gap-y-1">
                <span>
                  {item.course}
                  {item.school && <span className="text-muted"> · {item.school}</span>}
                </span>
                <span className="text-sm text-subtle">{item.status}</span>
              </li>
            ))}
          </ul>
        </Row>

        <Row label="Tecnologias">
          <dl className="grid gap-3">
            {stack.map((group) => (
              <div key={group.category} className="grid gap-1 sm:grid-cols-[9rem_1fr] sm:gap-6">
                <dt className="text-sm text-subtle sm:pt-px">{group.category}</dt>
                <dd>{group.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </Row>
      </div>
    </Section>
  );
}
