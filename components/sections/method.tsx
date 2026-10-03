import { Section } from "@/components/ui/section";

const steps = [
  { title: "Understand", text: "Understand the problem, requirements and constraints." },
  { title: "Architect", text: "Design the architecture, data flow and technical approach." },
  { title: "Build", text: "Use AI-assisted development to accelerate implementation.", ai: true },
  { title: "Validate", text: "Test, debug, review and deploy the final product." },
];

export function Method() {
  return (
    <Section id="method" title="How I build">
      <ol className="relative border-b border-line">
        <span aria-hidden="true" className="absolute top-10 bottom-10 left-3 w-px bg-line" />
        <span aria-hidden="true" className="absolute top-10 bottom-10 left-3 w-px scroll-fill-y bg-fg" />
        {steps.map((step, index) => (
          <li
            key={step.title}
            className="group relative grid gap-3 border-t border-line py-8 pl-12 md:grid-cols-12 md:items-baseline md:gap-8 md:py-10 md:pl-16"
          >
            <span className="absolute top-8 left-0 grid size-6 place-items-center rounded-full border border-line-strong bg-canvas font-mono text-[10px] text-muted transition-colors duration-300 group-hover:border-fg group-hover:text-fg md:top-[2.85rem]">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 md:col-span-6">
              <h3 className="type-display text-[length:clamp(1.6rem,3.2vw,2.5rem)]">{step.title}</h3>
              {step.ai && (
                <span className="rounded-md bg-select px-2 py-1 font-mono text-[11px] leading-none text-ai">
                  ✦ AI-assisted
                </span>
              )}
            </div>
            <p className="max-w-md leading-relaxed text-pretty text-muted md:col-span-6">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
