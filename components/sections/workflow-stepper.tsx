"use client";

import { m, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const STEP_MS = 4200;

const steps = [
  { id: "ide", label: "IDE", caption: "Context: the codebase, types and intent.", node: "border-subtle bg-canvas" },
  { id: "ai", label: "AI", caption: "Proposes implementations, options and fixes.", node: "border-ai bg-select" },
  { id: "developer", label: "Developer", caption: "Reviews, corrects and decides what ships.", node: "border-fg bg-fg" },
  { id: "testing", label: "Testing", caption: "Tests validate the behavior.", node: "border-subtle bg-canvas" },
  { id: "production", label: "Production", caption: "CI checks, then production.", node: "border-pass bg-pass" },
];

export function WorkflowStepper() {
  const [active, setActive] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const inView = useInView(ref, { amount: 0.45 });
  const reduceMotion = useReducedMotion();
  const playing = autoplay && !paused && inView && !reduceMotion;

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setActive((index) => (index + 1) % steps.length), STEP_MS);
    return () => clearTimeout(timer);
  }, [playing, active]);

  const select = (index: number) => {
    setAutoplay(false);
    setActive(index);
    tabs.current[index]?.focus();
  };

  // Arrow keys move between steps, as in any tablist.
  const onKeyDown = (event: React.KeyboardEvent) => {
    const keys: Record<string, number> = {
      ArrowDown: active + 1,
      ArrowRight: active + 1,
      ArrowUp: active - 1,
      ArrowLeft: active - 1,
      Home: 0,
      End: steps.length - 1,
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    select((keys[event.key] + steps.length) % steps.length);
  };

  return (
    <div
      ref={ref}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="grid gap-8 lg:grid-cols-12 lg:gap-10"
    >
      <div
        role="tablist"
        aria-label="AI-assisted development workflow"
        aria-orientation="vertical"
        onKeyDown={onKeyDown}
        className="relative flex flex-col lg:col-span-5"
      >
        <span aria-hidden="true" className="absolute top-6 bottom-6 left-[21px] w-px bg-line-strong" />
        {steps.map((step, index) => {
          const selected = index === active;
          return (
            <button
              key={step.id}
              ref={(element) => {
                tabs.current[index] = element;
              }}
              type="button"
              role="tab"
              id={`workflow-tab-${step.id}`}
              aria-selected={selected}
              aria-controls="workflow-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => select(index)}
              className={`relative flex gap-4 rounded-xl border px-4 py-3.5 text-left transition-colors duration-300 ${
                selected ? "border-line-strong bg-surface" : "border-transparent hover:bg-surface/60"
              }`}
            >
              <span
                aria-hidden="true"
                className={`relative mt-1.5 size-[11px] shrink-0 rounded-full border-2 ${step.node}`}
              />
              <span className="min-w-0">
                <span className={`type-title block text-base ${selected ? "text-fg" : "text-muted"}`}>
                  {step.label}
                </span>
                <span
                  className={`mt-1 text-sm leading-relaxed text-subtle ${selected ? "block" : "hidden lg:block"}`}
                >
                  {step.caption}
                </span>
              </span>
              {selected && playing && (
                <m.span
                  key={active}
                  aria-hidden="true"
                  className="absolute inset-x-4 bottom-0 h-px origin-left bg-subtle"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: STEP_MS / 1000, ease: "linear" }}
                />
              )}
            </button>
          );
        })}
      </div>

      <div
        id="workflow-panel"
        role="tabpanel"
        aria-labelledby={`workflow-tab-${steps[active].id}`}
        className="overflow-hidden rounded-2xl border border-line bg-surface lg:col-span-7"
      >
        <div className="flex h-11 items-center justify-between border-b border-line px-4 font-mono text-xs">
          <span className="text-muted">cart.ts</span>
          <span className="text-subtle">
            {active + 1}/{steps.length} · {steps[active].label}
          </span>
        </div>
        {/* Fixed to the tallest step (Developer) so the panel never jumps while it cycles. */}
        <div className="relative min-h-[23rem] overflow-x-auto p-5 font-mono text-[12px] leading-6 sm:min-h-[19rem] sm:p-6 sm:text-[13px] sm:leading-7">
          {/* Keyed so each step mounts fresh and fades in; no exit animation to wait on. */}
          <m.div
            key={active}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {vignettes[steps[active].id]}
          </m.div>
        </div>
      </div>
    </div>
  );
}

// ---------- What happens at each step: one small, concrete story about money in a cart. ----------

function Line({ n, children, mark = " ", tone = "" }: { n?: number; children?: React.ReactNode; mark?: string; tone?: string }) {
  return (
    <div className={`-mx-2 grid grid-cols-[1.25rem_1rem_1fr] rounded-sm px-2 whitespace-pre-wrap sm:whitespace-pre ${tone}`}>
      <span aria-hidden="true" className="text-line-strong select-none">
        {n ?? ""}
      </span>
      <span aria-hidden="true" className="select-none">
        {mark}
      </span>
      <span>{children}</span>
    </div>
  );
}

const T = {
  k: "text-muted",
  p: "text-subtle",
  n: "text-fg",
};

const typeLine = (field: string) => (
  <>
    <span className={T.k}>type </span>
    <span className={T.n}>Item</span>
    <span className={T.p}> = {"{ "}</span>
    <span className={T.n}>{field}</span>
    <span className={T.p}>: </span>
    <span className={T.k}>number</span>
    <span className={T.p}>; </span>
    <span className={T.n}>qty</span>
    <span className={T.p}>: </span>
    <span className={T.k}>number</span>
    <span className={T.p}>{" };"}</span>
  </>
);

const totalLine = (
  <>
    <span className={T.k}>const </span>
    <span className={T.n}>total</span>
    <span className={T.p}> = (</span>
    <span className={T.n}>items</span>
    <span className={T.p}>: </span>
    <span className={T.n}>Item</span>
    <span className={T.p}>[]) =&gt;</span>
  </>
);

const reduceLine = (field: string) => `  items.reduce((t, i) => t + i.${field} * i.qty, 0);`;

const vignettes: Record<string, React.ReactNode> = {
  ide: (
    <>
      <Line n={1}>{typeLine("price")}</Line>
      <Line n={2} />
      <Line n={3}>{totalLine}</Line>
      <Line n={4}>
        {"  "}
        <span className="inline-block h-4 w-[2px] translate-y-[3px] animate-blink bg-fg" />
      </Line>
    </>
  ),
  ai: (
    <>
      <Line n={1}>{typeLine("price")}</Line>
      <Line n={2} />
      <Line n={3}>{totalLine}</Line>
      <Line n={4} tone="bg-select/40">
        <span className="text-ai/80 italic">{reduceLine("price")}</span>
      </Line>
      <p className="mt-6 flex items-center gap-2 text-[11px] text-ai">
        <kbd className="rounded border border-ai/30 px-1.5 py-px">Tab</kbd>
        AI suggestion — waiting for review
      </p>
    </>
  ),
  developer: (
    <>
      <Line n={1} mark="-" tone="text-subtle line-through decoration-subtle/50">
        {"type Item = { price: number; qty: number };"}
      </Line>
      <Line n={1} mark="+" tone="bg-pass/[0.08] text-fg">
        {"type Item = { cents: number; qty: number };"}
      </Line>
      <Line n={2} />
      <Line n={3}>{totalLine}</Line>
      <Line n={4} mark="-" tone="text-subtle line-through decoration-subtle/50">
        {reduceLine("price")}
      </Line>
      <Line n={4} mark="+" tone="bg-pass/[0.08] text-fg">
        {reduceLine("cents")}
      </Line>
      <p className="mt-6 max-w-sm rounded-lg border border-line-strong bg-raised px-3.5 py-2.5 font-sans text-[13px] leading-relaxed whitespace-normal text-muted">
        <span className="text-fg">Review:</span> store money in integer cents to avoid floating-point
        rounding.
      </p>
    </>
  ),
  testing: (
    <>
      <p className="text-subtle">$ npm test</p>
      <div className="mt-4 space-y-1">
        <p><span className="text-pass">✓</span> <span className="text-muted">adds price × quantity</span></p>
        <p><span className="text-pass">✓</span> <span className="text-muted">returns 0 for an empty cart</span></p>
        <p><span className="text-pass">✓</span> <span className="text-muted">keeps totals in integer cents</span></p>
      </div>
      <p className="mt-6 text-pass">All tests passed</p>
    </>
  ),
  production: (
    <>
      <p className="text-subtle">$ git push origin main</p>
      <div className="mt-4 space-y-1">
        <p><span className="text-pass">✓</span> <span className="text-muted">Build</span></p>
        <p><span className="text-pass">✓</span> <span className="text-muted">Lint &amp; type check</span></p>
        <p><span className="text-pass">✓</span> <span className="text-muted">Tests</span></p>
      </div>
      <p className="mt-6 flex items-center gap-2.5 text-fg">
        <span className="relative flex size-2">
          <span className="absolute inset-0 animate-ping-soft rounded-full bg-pass" />
          <span className="relative size-2 rounded-full bg-pass" />
        </span>
        Deployed to production
      </p>
    </>
  ),
};
