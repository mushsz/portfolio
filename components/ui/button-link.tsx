import { ArrowUpRight } from "lucide-react";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

const variants = {
  primary: "bg-fg text-canvas hover:bg-fg/85",
  secondary: "border border-line-strong text-fg hover:bg-raised",
};

export function ButtonLink({ href, children, variant = "secondary", className = "" }: Props) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external && { target: "_blank", rel: "noreferrer" })}
      className={`inline-flex h-11 items-center gap-2 rounded-lg px-5 text-sm font-medium transition-colors duration-200 ${variants[variant]} ${className}`}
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
