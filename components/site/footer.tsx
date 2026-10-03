import { profile } from "@/content/profile";

const links = [
  { label: "GitHub", href: profile.github },
  { label: "LinkedIn", href: profile.linkedin },
  { label: "Email", href: `mailto:${profile.email}` },
];

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-col gap-8 py-12 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="type-display text-[15px] tracking-normal">Matheus.</p>
          <p className="mt-2 text-sm text-muted">{profile.role}</p>
        </div>
        <ul className="flex gap-6 text-sm text-muted">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                {...(link.href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
                className="transition-colors duration-200 hover:text-fg"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="wrap pb-10 font-mono text-xs text-subtle">
        © {new Date().getFullYear()} {profile.shortName}
      </div>
    </footer>
  );
}
