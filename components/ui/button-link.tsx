"use client";

import { ArrowUpRight } from "lucide-react";
import { useMagnetic } from "./magnetic";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "inverse";
  className?: string;
};

// Pill buttons: solid ink for the main action, outlined for the rest, inverse on dark blocks.
const variants = {
  primary: "border-fg bg-fg text-canvas hover:opacity-90",
  secondary: "border-line-strong text-fg hover:border-fg",
  inverse: "border-canvas bg-canvas text-fg hover:opacity-90",
};

export function ButtonLink({ href, children, variant = "secondary", className = "" }: Props) {
  const external = href.startsWith("http");
  const magnetic = useMagnetic<HTMLAnchorElement>();
  return (
    <a
      href={href}
      {...(external && { target: "_blank", rel: "noreferrer" })}
      {...magnetic}
      className={`magnetic inline-flex h-12 items-center gap-2 rounded-full border px-6 text-[15px] font-medium ${variants[variant]} ${className}`}
    >
      {children}
      {external && (
        <>
          <ArrowUpRight aria-hidden="true" className="size-4" />
          <span className="sr-only">(abre em nova aba)</span>
        </>
      )}
    </a>
  );
}
