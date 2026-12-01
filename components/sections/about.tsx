import { Section } from "@/components/ui/section";
import { education } from "@/content/experience";
import { profile } from "@/content/profile";
import { stack } from "@/content/stack";

export function About() {
  return (
    <Section id="sobre" title="Sobre">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="reveal lg:col-span-5">
          <p className="text-[length:clamp(1.25rem,2vw,1.5rem)] leading-snug font-medium tracking-tight text-pretty">
            {profile.bio[0]}
          </p>
          <p className="mt-5 leading-relaxed text-pretty text-muted">{profile.bio.slice(1).join(" ")}</p>
          <p className="mt-5 text-[15px] text-muted">{profile.languages.join(" · ")}</p>
        </div>

        <div className="grid gap-12 lg:col-span-7">
          <div className="reveal">
            <h3 className="type-title text-lg">Tecnologias</h3>
            <dl className="mt-4 divide-y divide-line border-y border-line">
              {stack.map((group) => (
                <div key={group.category} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
                  <dt className="text-[15px] text-subtle">{group.category}</dt>
                  <dd className="leading-relaxed">{group.items.join(" · ")}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="reveal">
            <h3 className="type-title text-lg">Formação</h3>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {education.map((item) => (
                <li key={item.course} className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-4">
                  <span>
                    {item.course}
                    {item.school && <span className="text-muted"> · {item.school}</span>}
                  </span>
                  <span className="text-[15px] text-subtle">{item.status}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}
