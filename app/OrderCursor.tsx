"use client";

import { useEffect, useRef, useState } from "react";
import { OPEN_IN_NEW_TAB, ORDER_URL } from "./config";
import { track } from "./lib/track";

/**
 * Laptop/desktop only (≥1024px + a real mouse):
 *  - replaces the system cursor with the spinning "Order online" badge
 *  - a click anywhere on the page opens the order site
 */
export default function OrderCursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [overLink, setOverLink] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add("order-cursor");

    const target = { x: -200, y: -200 };
    const pos = { x: -200, y: -200 };
    let raf = 0;

    const loop = () => {
      // light easing so the badge glides behind the pointer
      pos.x += (target.x - pos.x) * 0.28;
      pos.y += (target.y - pos.y) * 0.28;
      if (ref.current) ref.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!visible) {
        pos.x = e.clientX;
        pos.y = e.clientY;
      }
      // the "Order online" badge only shows over the landing section
      const t = e.target as HTMLElement;
      setVisible(!!t.closest("[data-click-order]"));
      setOverLink(!!t.closest("a, button"));
      // elements can ask for their own badge text, e.g. the Chali Meter Santa: data-cursor-label="Check the Chali Meter"
      setLabel(t.closest("[data-cursor-label]")?.getAttribute("data-cursor-label") ?? null);
    };
    const onLeave = () => setVisible(false);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    // Click anywhere IN THE LANDING SECTION → order. Real links handle themselves.
    const onClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (!t.closest("[data-click-order]")) return;
      if (t.closest("a, button")) return;
      if (window.getSelection()?.toString()) return; // they were selecting text
      track("order_online", "cursor");
      if (OPEN_IN_NEW_TAB) window.open(ORDER_URL, "_blank", "noopener");
      else window.location.href = ORDER_URL;
    };

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    window.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("order-cursor");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("click", onClick);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled]);

  if (!enabled) return null;

  // a labelled element keeps the badge full size so its text stays readable
  const scale = pressed ? 0.85 : label ? 1 : overLink ? 0.62 : 1;

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[100] will-change-transform"
      style={{ opacity: visible ? 1 : 0, transition: "opacity .2s" }}
    >
      <div
        className="relative grid h-[clamp(6rem,14dvh,8.5rem)] w-[clamp(6rem,14dvh,8.5rem)] place-items-center rounded-full bg-chaap-red text-cream shadow-2xl shadow-black/60"
        style={{ transform: `scale(${scale})`, transition: "transform .25s cubic-bezier(.2,.8,.2,1)" }}
      >
        <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full animate-[spin_16s_linear_infinite]">
          <defs>
            <path id="cursor-circ" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
          </defs>
          {label ? (
            <text className="fill-cream font-display text-[18px] uppercase" textLength="452" lengthAdjust="spacing">
              <textPath href="#cursor-circ">{`${label} · ${label} ·`}</textPath>
            </text>
          ) : (
            <text className="fill-cream font-display text-[19px] uppercase tracking-[0.28em]">
              <textPath href="#cursor-circ">Order online · Hot off the tandoor ·</textPath>
            </text>
          )}
        </svg>
        {label ? (
          <svg viewBox="0 0 24 24" fill="none" className="relative h-[30%] w-[30%]" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
            <path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 2 3-2M9 20l3-2 3 2" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" className="relative h-1/4 w-1/4 transition-transform duration-300" style={{ transform: overLink ? "rotate(0deg)" : "rotate(-45deg)" }}>
            <path d="M4 12h15m0 0-6-6m6 6-6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </div>
    </div>
  );
}
