import { useRef } from "react";

// Pulls an element a few pixels toward the mouse while it hovers; it eases back on leave (CSS class "magnetic").
// Mouse/trackpad only; off when the user asks for reduced motion.
export function useMagnetic<T extends HTMLElement>(strength = 0.22) {
  const ref = useRef<T>(null);

  const onPointerMove = (event: React.PointerEvent<T>) => {
    const el = ref.current;
    if (!el || event.pointerType !== "mouse") return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = el.getBoundingClientRect();
    const x = (event.clientX - box.left - box.width / 2) * strength;
    const y = (event.clientY - box.top - box.height / 2) * strength;
    el.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
  };

  const onPointerLeave = () => {
    if (ref.current) ref.current.style.translate = "";
  };

  return { ref, onPointerMove, onPointerLeave };
}
