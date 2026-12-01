"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { useMagnetic } from "@/components/ui/magnetic";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const magnetic = useMagnetic<HTMLButtonElement>();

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
      {...magnetic}
      className="magnetic grid size-12 place-items-center rounded-full border border-current/30 opacity-80 hover:opacity-100"
    >
      {copied ? <Check aria-hidden="true" className="size-4" /> : <Copy aria-hidden="true" className="size-4" />}
      <span className="sr-only" aria-live="polite">
        {copied ? "Endereço de e-mail copiado" : "Copiar endereço de e-mail"}
      </span>
    </button>
  );
}
