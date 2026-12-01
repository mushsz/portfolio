"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { projects } from "@/content/projects";

// Back to front: the first project (HOF Hub) is drawn last so it sits in front.
const layers = [
  { left: "2%", top: "4%", z: -160, delay: "-1s" },
  { left: "24%", top: "22%", z: -40, delay: "-3s" },
  { left: "8%", top: "44%", z: 80, delay: "-5s" },
  { left: "30%", top: "58%", z: 200, delay: "-2s", width: "58%" },
];

const shots = projects
  .flatMap((project) => (project.image ? [project.image] : []))
  .slice(0, layers.length)
  .reverse();

// Decorative: the same screenshots appear, with their alt text, in the Projects section.
export function Showcase() {
  const scene = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scene.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const onPointer = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const x = event.clientX / innerWidth - 0.5;
        const y = event.clientY / innerHeight - 0.5;
        el.style.setProperty("--rx", `${(x * 14).toFixed(2)}deg`);
        el.style.setProperty("--ry", `${(-y * 10).toFixed(2)}deg`);
      });
    };
    // While the hero scrolls away, the layers drift apart and the whole stack turns.
    const onScroll = () => {
      const progress = Math.min(scrollY / innerHeight, 1);
      el.style.setProperty("--spread", (1 + progress * 1.6).toFixed(3));
      el.style.setProperty("--turn", progress.toFixed(3));
    };

    onScroll();
    addEventListener("pointermove", onPointer, { passive: true });
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("pointermove", onPointer);
      removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className="showcase" aria-hidden="true">
      <div ref={scene} className="showcase-scene">
        {shots.map((shot, i) => {
          const layer = layers[layers.length - shots.length + i];
          return (
            // Outer box: place in the stack and the fly-in on load. Inner card: the window itself, floating.
            <div
              key={shot.src}
              className="showcase-window"
              style={
                {
                  left: layer.left,
                  top: layer.top,
                  width: layer.width,
                  "--z": `${layer.z}px`,
                  "--i": i,
                } as React.CSSProperties
              }
            >
              <div className="showcase-card" style={{ "--delay": layer.delay } as React.CSSProperties}>
                <div className="showcase-bar">
                  <i />
                  <i />
                  <i />
                </div>
                <Image
                  src={shot.src}
                  alt=""
                  width={1600}
                  height={900}
                  priority={i === shots.length - 1}
                  sizes="(min-width: 1024px) 34rem, 80vw"
                  className="block h-[calc(100%-1.625rem)] w-full object-cover object-top"
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
