import { ArrowUpRight } from "lucide-react";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  icon?: React.ReactNode;
  className?: string;
};

const variants = {
  primary: "bg-fg text-canvas hover:bg-white",
  secondary: "border border-line-strong text-fg hover:border-subtle hover:bg-raised",
};

export function ButtonLink({ href, children, variant = "secondary", icon, className = "" }: Props) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external && { target: "_blank", rel: "noreferrer" })}
      className={`group inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-medium transition-[background-color,border-color,transform] duration-200 active:scale-[0.98] ${variants[variant]} ${className}`}
    >
      {icon}
      {children}
      <ArrowUpRight
        aria-hidden="true"
        className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  );
}
