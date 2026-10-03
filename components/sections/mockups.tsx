import type { Project } from "@/content/projects";

// Coded interface sketches that stand in for real screenshots (decorative, hidden from screen readers).
export function Mockup({ kind }: { kind: Project["mockup"] }) {
  const Sketch = { market: Market, landing: Landing }[kind];
  return (
    <div aria-hidden="true" className="absolute inset-0 select-none">
      <Sketch />
    </div>
  );
}

function Window({ children }: { children: React.ReactNode }) {
  return (
    <div className="absolute inset-x-[7%] top-[11%] bottom-0 overflow-hidden rounded-t-xl border border-b-0 border-line-strong bg-surface shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)]">
      {children}
    </div>
  );
}

function Bar({ className = "" }: { className?: string }) {
  return <span className={`block h-1.5 rounded-full bg-line-strong ${className}`} />;
}

// A market chart with an AI reading next to it.
function Market() {
  const line = "0,78 22,70 44,74 66,58 88,62 110,46 132,52 154,38 176,44 198,30 220,36 242,22 264,28 286,16 300,20";
  return (
    <Window>
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <span className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-fg/80" />
          <Bar className="w-14" />
        </span>
        <span className="flex gap-1">
          {["1D", "1W", "1M"].map((range, index) => (
            <span
              key={range}
              className={`rounded px-1.5 py-0.5 font-mono text-[9px] ${index === 1 ? "bg-raised text-fg" : "text-subtle"}`}
            >
              {range}
            </span>
          ))}
        </span>
      </div>
      <div className="grid h-full grid-cols-[1.5fr_1fr]">
        <div className="relative border-r border-line p-4">
          <svg viewBox="0 0 300 100" preserveAspectRatio="none" className="h-[58%] w-full overflow-visible">
            <path
              d="M0 25 H300 M0 50 H300 M0 75 H300"
              className="stroke-line"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
            <polygon points={`0,100 ${line} 300,100`} className="fill-fg/[0.04]" />
            <polyline
              points={line}
              className="fill-none stroke-fg/80"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <div className="mt-4 flex gap-3">
            <Bar className="w-10" />
            <Bar className="w-14" />
            <Bar className="w-8" />
          </div>
        </div>
        <div className="space-y-2.5 p-3 sm:p-4">
          <div className="space-y-2 rounded-lg border border-ai/25 bg-select/30 p-2.5">
            <span className="block text-[10px] font-medium text-ai">✦ AI analysis</span>
            <Bar className="w-full bg-ai/30" />
            <Bar className="w-4/5 bg-ai/30" />
            <Bar className="w-3/5 bg-ai/30" />
          </div>
          <div className="space-y-2 rounded-lg border border-line p-2.5">
            <Bar className="w-2/3" />
            <Bar className="w-1/2" />
          </div>
        </div>
      </div>
    </Window>
  );
}

// A product landing page: navigation, headline, call to action and a product grid.
function Landing() {
  return (
    <Window>
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <span className="flex items-center gap-2">
          <span className="grid size-3.5 place-items-center rounded-sm bg-fg/90">
            <span className="relative block size-2">
              <span className="absolute inset-x-0 top-[3px] h-0.5 bg-canvas" />
              <span className="absolute inset-y-0 left-[3px] w-0.5 bg-canvas" />
            </span>
          </span>
          <Bar className="w-12" />
        </span>
        <span className="flex items-center gap-3">
          <Bar className="hidden w-6 sm:block" />
          <Bar className="hidden w-6 sm:block" />
          <span className="h-4 w-10 rounded-full bg-fg/90" />
        </span>
      </div>
      <div className="px-5 pt-5 sm:px-6 sm:pt-6">
        <span className="block h-2.5 w-[62%] rounded-full bg-fg/80" />
        <span className="mt-2 block h-2.5 w-[44%] rounded-full bg-fg/80" />
        <Bar className="mt-3.5 w-[52%]" />
        <span className="mt-4 block h-5 w-20 rounded-full border border-line-strong" />
        <div className="mt-5 grid grid-cols-3 gap-2.5">
          {[0, 1, 2].map((item) => (
            <div key={item} className="rounded-lg border border-line p-2">
              <span className="block aspect-[4/3] rounded-md bg-raised" />
              <Bar className="mt-2 w-4/5" />
              <Bar className="mt-1.5 w-1/2" />
            </div>
          ))}
        </div>
      </div>
    </Window>
  );
}
