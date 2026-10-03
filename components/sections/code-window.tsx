// Monochrome syntax on purpose: the only color in the window is the AI suggestion (blue)
// and its accepted state (green), matching the color meaning used across the page.
const tone = {
  comment: "italic text-subtle",
  keyword: "text-muted",
  name: "text-fg",
  key: "text-[#b9b9c4]",
  string: "text-fg",
  punct: "text-subtle",
};

type Token = [keyof typeof tone, string];

const lines: Token[][] = [
  [["comment", "// I ship products, not just code."]],
  [
    ["keyword", "const "],
    ["name", "product"],
    ["punct", " = "],
    ["keyword", "await "],
    ["name", "build"],
    ["punct", "({"],
  ],
  [["key", "  frontend"], ["punct", ": "], ["string", '"React"'], ["punct", ","]],
  [["key", "  backend"], ["punct", ": "], ["string", '"Node.js"'], ["punct", ","]],
  [], // the AI suggestion line, rendered separately below
  [["punct", "});"]],
  [],
  [
    ["keyword", "await "],
    ["name", "product"],
    ["punct", "."],
    ["name", "ship"],
    ["punct", "();"],
  ],
];

const SUGGESTION_LINE = 4;

export function CodeWindow() {
  return (
    <figure
      aria-label="Code sample: building a product with React, Node.js and AI"
      className="overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)]"
    >
      <div className="flex h-11 items-center gap-2 border-b border-line px-4">
        <span className="size-2.5 rounded-full bg-line-strong" />
        <span className="size-2.5 rounded-full bg-line-strong" />
        <span className="size-2.5 rounded-full bg-line-strong" />
        <span className="ml-3 font-mono text-xs text-muted">product.ts</span>
      </div>

      <pre className="overflow-x-auto py-5 font-mono text-[13px] leading-7 sm:text-sm">
        <code className="grid">
          {lines.map((tokens, index) => (
            <span key={index} className="relative grid grid-cols-[3rem_1fr] pr-5">
              <span aria-hidden="true" className="select-none pr-4 text-right text-line-strong">
                {index + 1}
              </span>
              {index === SUGGESTION_LINE ? (
                <Suggestion />
              ) : (
                <span>
                  {tokens.map(([kind, text], i) => (
                    <span key={i} className={tone[kind]}>
                      {text}
                    </span>
                  ))}
                  {tokens.length === 0 && " "}
                </span>
              )}
            </span>
          ))}
        </code>
      </pre>

      <div className="flex h-9 items-center justify-between border-t border-line px-4 font-mono text-[11px] text-subtle">
        <span>main · TypeScript</span>
        <span className="grid justify-items-end">
          <span aria-hidden="true" className="col-start-1 row-start-1 animate-ghost text-ai">
            ✦ AI suggestion
          </span>
          <span className="col-start-1 row-start-1 animate-accept text-pass">✓ Reviewed &amp; accepted</span>
        </span>
      </div>
    </figure>
  );
}

function Suggestion() {
  return (
    <span className="relative grid">
      <span
        aria-hidden="true"
        className="absolute -inset-x-1 inset-y-0.5 animate-flash rounded-sm bg-select"
      />
      <span aria-hidden="true" className="relative col-start-1 row-start-1 animate-ghost">
        <span className="italic text-ai/70">{"  ai: true,"}</span>
        <kbd className="ml-3 rounded border border-ai/30 px-1.5 py-px font-mono text-[10px] text-ai/80 not-italic">
          Tab
        </kbd>
      </span>
      <span className="relative col-start-1 row-start-1 animate-accept">
        <span className={tone.key}>{"  ai"}</span>
        <span className={tone.punct}>: </span>
        <span className={tone.name}>true</span>
        <span className={tone.punct}>,</span>
      </span>
    </span>
  );
}
