"use client";

import { ArrowUp, Sparkle, X } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { useEffect, useRef, useState } from "react";

type Message = { role: "user" | "assistant"; content: string };

const suggestions = [
  "What technologies does Matheus use?",
  "Tell me about his projects.",
  "What's his development workflow?",
  "What makes his portfolio different?",
];

export function Assistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  // Screen readers hear each finished answer once, not every streamed word.
  const [announcement, setAnnouncement] = useState("");
  const triggerRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      triggerRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages]);

  const close = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  const ask = async (question: string) => {
    const text = question.trim();
    if (!text || pending) return;
    const history: Message[] = [...messages, { role: "user", content: text }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setInput("");
    setPending(true);

    const append = (chunk: string) =>
      setMessages((current) => {
        const last = current[current.length - 1];
        return [...current.slice(0, -1), { ...last, content: last.content + chunk }];
      });

    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.slice(-10) }),
      });
      if (!response.ok || !response.body) throw new Error(`Assistant replied ${response.status}`);
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let answer = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        answer += chunk;
        append(chunk);
      }
      setAnnouncement(answer);
    } catch {
      const error = "I couldn't answer right now. Try again, or use the Contact section.";
      setMessages((current) => [...current.slice(0, -1), { role: "assistant", content: error }]);
      setAnnouncement(error);
    } finally {
      setPending(false);
    }
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="assistant-panel"
        className="fixed right-4 bottom-4 z-40 inline-flex h-11 items-center gap-2 rounded-full border border-line-strong bg-surface/90 pr-4 pl-3.5 text-sm font-medium text-fg shadow-[0_12px_40px_-12px_rgba(0,0,0,0.9)] backdrop-blur-md transition-[border-color,background-color,transform] duration-200 hover:border-subtle hover:bg-raised active:scale-[0.98] sm:right-6 sm:bottom-6"
      >
        <Sparkle aria-hidden="true" className="size-4 fill-ai text-ai" />
        Ask my AI
      </button>

      <AnimatePresence>
        {open && (
          <m.div
            id="assistant-panel"
            role="dialog"
            aria-labelledby="assistant-title"
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-3 bottom-3 z-50 flex h-[min(34rem,calc(100dvh-5rem))] origin-bottom-right flex-col overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-[0_30px_90px_-20px_rgba(0,0,0,0.95)] sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[25rem]"
          >
            <header className="flex items-start justify-between gap-4 border-b border-line px-5 py-4">
              <div>
                <h2 id="assistant-title" className="flex items-center gap-2 text-sm font-medium">
                  <Sparkle aria-hidden="true" className="size-3.5 fill-ai text-ai" />
                  Ask my AI
                </h2>
                <p className="mt-1 text-xs text-subtle">Answers come from this site&apos;s content.</p>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close assistant"
                className="-mt-1 -mr-2 grid size-9 place-items-center rounded-full text-muted transition-colors hover:bg-raised hover:text-fg"
              >
                <X aria-hidden="true" className="size-4" />
              </button>
            </header>

            <p className="sr-only" aria-live="polite">
              {announcement}
            </p>
            <div ref={listRef} className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
              {messages.length === 0 ? (
                <div>
                  <p className="text-sm leading-relaxed text-muted">
                    Hi — I can tell you about Matheus&apos;s stack, projects and the way he builds software.
                  </p>
                  <ul className="mt-5 space-y-2">
                    {suggestions.map((suggestion) => (
                      <li key={suggestion}>
                        <button
                          type="button"
                          onClick={() => ask(suggestion)}
                          className="w-full rounded-xl border border-line px-3.5 py-2.5 text-left text-sm text-fg transition-colors duration-200 hover:border-line-strong hover:bg-raised"
                        >
                          {suggestion}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                messages.map((message, index) =>
                  message.role === "user" ? (
                    <p
                      key={index}
                      className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-raised px-3.5 py-2 text-sm text-fg"
                    >
                      {message.content}
                    </p>
                  ) : (
                    <div key={index} className="flex gap-3 text-sm leading-relaxed text-muted">
                      <Sparkle aria-hidden="true" className="mt-1 size-3.5 shrink-0 fill-ai text-ai" />
                      {message.content ? (
                        <p>{message.content}</p>
                      ) : (
                        <p className="flex items-center gap-1 pt-1.5" aria-label="Thinking">
                          {[0, 1, 2].map((dot) => (
                            <span
                              key={dot}
                              className="size-1 animate-pulse rounded-full bg-subtle"
                              style={{ animationDelay: `${dot * 150}ms` }}
                            />
                          ))}
                        </p>
                      )}
                    </div>
                  ),
                )
              )}
            </div>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                ask(input);
              }}
              className="flex items-center gap-2 border-t border-line p-3"
            >
              <label htmlFor="assistant-input" className="sr-only">
                Your question
              </label>
              <input
                ref={inputRef}
                id="assistant-input"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                maxLength={500}
                autoComplete="off"
                placeholder="Ask about Matheus…"
                className="h-10 min-w-0 flex-1 rounded-full bg-canvas px-4 text-sm text-fg placeholder:text-subtle focus:outline-none focus-visible:ring-1 focus-visible:ring-ai"
              />
              <button
                type="submit"
                disabled={!input.trim() || pending}
                aria-label="Send question"
                className="grid size-10 shrink-0 place-items-center rounded-full bg-fg text-canvas transition-opacity disabled:opacity-30"
              >
                <ArrowUp aria-hidden="true" className="size-4" />
              </button>
            </form>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
