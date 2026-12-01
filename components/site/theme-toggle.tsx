"use client";

import { Moon, Sun } from "lucide-react";

// The theme lives on <html data-theme>, so the icon swaps through CSS and no React state is needed.
export function ThemeToggle({ className = "" }: { className?: string }) {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage blocked: the choice just won't survive a reload.
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Alternar entre tema claro e escuro"
      className={`grid size-9 place-items-center rounded-full border border-line text-muted transition-colors duration-150 hover:border-line-strong hover:text-fg ${className}`}
    >
      <Moon aria-hidden="true" className="size-4 dark:hidden" />
      <Sun aria-hidden="true" className="hidden size-4 dark:block" />
    </button>
  );
}
