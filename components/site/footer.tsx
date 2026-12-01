import { profile } from "@/content/profile";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-col gap-2 py-10 text-[15px] text-subtle sm:flex-row sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p>
          {profile.role} · {profile.city}, {profile.country}
        </p>
      </div>
    </footer>
  );
}
