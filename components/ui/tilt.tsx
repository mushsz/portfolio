"use client";

import { useRef } from "react";

type Props = {
  children: React.ReactNode;
  className?: string;
  // Maximum rotation, in degrees, at the card's edges.
  max?: number;
};

// Tilts its content in 3D toward the pointer. Mouse/trackpad only; off when the user asks for reduced motion.
export function Tilt({ children, className = "", max = 5 }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  const move = (event: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || event.pointerType !== "mouse") return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = el.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    el.style.setProperty("--rx", `${(-y * max * 2).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(x * max * 2).toFixed(2)}deg`);
  };

  const reset = () => {
    ref.current?.style.setProperty("--rx", "0deg");
    ref.current?.style.setProperty("--ry", "0deg");
  };

  return (
    <div ref={ref} onPointerMove={move} onPointerLeave={reset} className={`tilt ${className}`}>
      {children}
    </div>
  );
}
