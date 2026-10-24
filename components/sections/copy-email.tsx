"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked (e.g. insecure context): the Email button still opens the mail app.
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="grid size-11 place-items-center rounded-lg border border-line-strong text-muted transition-colors duration-200 hover:border-subtle hover:bg-raised hover:text-fg"
    >
      {copied ? <Check aria-hidden="true" className="size-4 text-fg" /> : <Copy aria-hidden="true" className="size-4" />}
      <span className="sr-only" aria-live="polite">
        {copied ? "Endereço de e-mail copiado" : "Copiar endereço de e-mail"}
      </span>
    </button>
  );
}
