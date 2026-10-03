import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { Pipeline } from "./pipeline";

export function Beyond() {
  return (
    <Section id="process" title="Building beyond the UI">
      <Pipeline />
      <Reveal>
        <p className="mt-20 max-w-4xl text-[length:clamp(1.45rem,3vw,2.3rem)] leading-[1.28] font-medium tracking-tight text-subtle sm:mt-28">
          I use <span className="text-ai">AI as a development accelerator</span> — while keeping{" "}
          <span className="text-fg">
            architecture, engineering decisions, validation and code quality under human control.
          </span>
        </p>
      </Reveal>
    </Section>
  );
}
