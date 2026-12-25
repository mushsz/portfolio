"use client";

import { Moon, Sun } from "lucide-react";
import { useLayoutEffect } from "react";

// The theme lives on <html data-theme>, so the icon swaps through CSS and no React state is needed.
export function ThemeToggle({ className = "" }: { className?: string }) {
  // Netlify's free badge breaks hydration, and React then rebuilds <html> without data-theme: put the saved theme back.
  useLayoutEffect(() => {
    const root = document.documentElement;
    if (root.dataset.theme) return;
    let saved: string | null = null;
    try {
      saved = localStorage.getItem("theme");
    } catch {
      // Storage blocked: stay on light.
    }
    root.dataset.theme = saved === "dark" ? "dark" : "light";
  }, []);

  const toggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    const apply = () => {
      root.dataset.theme = next;
    };

    // The new theme opens as a circle from the button (theme-reveal in globals.css); otherwise it just switches.
    if (document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const box = event.currentTarget.getBoundingClientRect();
      const x = box.left + box.width / 2;
      const y = box.top + box.height / 2;
      root.style.setProperty("--reveal-x", `${x}px`);
      root.style.setProperty("--reveal-y", `${y}px`);
      root.style.setProperty(
        "--reveal-r",
        `${Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))}px`,
      );
      document.startViewTransition(apply);
    } else {
      apply();
    }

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
