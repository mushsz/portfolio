"use client";

import { m } from "motion/react";

// `ai: true` marks the stages where AI is in the loop; the rest are human decisions.
const stages = [
  { name: "Problem", detail: "Requirements & constraints", ai: false },
  { name: "Architecture", detail: "Data model & system design", ai: false },
  { name: "Development", detail: "AI-assisted implementation", ai: true },
  { name: "AI Integration", detail: "LLM APIs, RAG & agents", ai: true },
  { name: "Testing", detail: "Tests, debugging & review", ai: false },
  { name: "Deployment", detail: "CI/CD & production", ai: false },
];

const ease = [0.16, 1, 0.3, 1] as const;

export function Pipeline() {
  return (
    <div>
      <ol className="relative grid gap-9 md:grid-cols-6 md:gap-0">
        <m.span
          aria-hidden="true"
          className="absolute top-2 bottom-8 left-[5px] w-px origin-top bg-line-strong md:hidden"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, margin: "0px 0px -15% 0px" }}
          transition={{ duration: 1.2, ease }}
        />
        <m.span
          aria-hidden="true"
          className="absolute top-[5px] left-0 hidden h-px w-[calc(500%/6)] origin-left bg-line-strong md:block"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "0px 0px -15% 0px" }}
          transition={{ duration: 1.2, ease }}
        />
        {stages.map((stage, index) => (
          <m.li
            key={stage.name}
            className="relative pl-9 md:pt-9 md:pr-4 md:pl-0"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
            transition={{ duration: 0.6, delay: 0.15 + index * 0.1, ease }}
          >
            <span
              aria-hidden="true"
              className={`absolute top-1 left-0 size-[11px] rounded-full border-2 md:top-0 ${
                stage.ai ? "border-ai bg-select" : "border-fg bg-canvas"
              }`}
            />
            <h3 className="type-title text-base">{stage.name}</h3>
            <p className="mt-1.5 font-mono text-xs leading-relaxed text-subtle">{stage.detail}</p>
            <span className="sr-only">{stage.ai ? "(AI in the loop)" : "(human decision)"}</span>
          </m.li>
        ))}
      </ol>

      <div aria-hidden="true" className="mt-12 flex flex-wrap gap-x-8 gap-y-3 type-label text-subtle">
        <span className="flex items-center gap-2.5">
          <span className="size-[9px] rounded-full border-2 border-fg" />
          Human decision
        </span>
        <span className="flex items-center gap-2.5">
          <span className="size-[9px] rounded-full border-2 border-ai bg-select" />
          AI in the loop
        </span>
      </div>
    </div>
  );
}
