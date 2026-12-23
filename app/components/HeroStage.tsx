"use client";

import { useEffect, useRef } from "react";

/**
 * Pins the hero to the screen (position: sticky) so the next sections
 * slide up over it. As it gets covered it sinks back slightly and darkens.
 */
export default function HeroStage({ children }: { children: React.ReactNode }) {
  const inner = useRef<HTMLDivElement>(null);
  const shade = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const update = () => {
      raf = 0;
      const p = Math.min(1, Math.max(0, window.scrollY / window.innerHeight));
      if (inner.current && !reduce) {
        inner.current.style.transform = `scale(${1 - p * 0.06}) translateY(${p * -3}%)`;
      }
      if (shade.current) shade.current.style.opacity = String(p * 0.75);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div id="top" data-click-order className="sticky top-0 z-0 h-dvh overflow-hidden bg-black">
      <div ref={inner} className="h-full origin-top will-change-transform">
        {children}
      </div>
      <div ref={shade} className="pointer-events-none absolute inset-0 bg-black opacity-0" />
    </div>
  );
}
