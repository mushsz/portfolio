import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { stack } from "@/content/stack";

export function Stack() {
  return (
    <Section id="stack" title="Tech stack">
      <dl className="border-t border-line">
        {stack.map((group) => {
          const ai = group.category === "AI";
          return (
            <Reveal
              key={group.category}
              className="grid gap-5 border-b border-line py-8 md:grid-cols-12 md:items-center md:gap-8"
            >
              <dt className="md:col-span-4">
                <span className="type-title block text-lg">{group.category}</span>
                <span className="mt-1 block text-sm text-subtle">{group.summary}</span>
              </dt>
              <dd className="md:col-span-8">
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className={`rounded-full border px-3.5 py-1.5 text-sm transition-colors duration-200 ${
                        ai
                          ? "border-ai/25 bg-select/40 text-ai hover:border-ai/50"
                          : "border-line text-fg hover:border-line-strong hover:bg-raised"
                      }`}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </Reveal>
          );
        })}
      </dl>
    </Section>
  );
}
