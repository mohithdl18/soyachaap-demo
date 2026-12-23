"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { OPEN_IN_NEW_TAB, ORDER_URL } from "./config";
import { track as trackClick } from "./lib/track";

const PAD = 6; // gap between track edge and thumb (px)
const DONE_AT = 0.72; // release past 72% of the travel to order
const EASE = "cubic-bezier(.22,1,.36,1)";

/**
 * Mobile "slide to pay"-style order control.
 * - drag the thumb to the end → opens the order site
 * - a plain tap auto-slides it across and orders too (nobody gets stuck)
 */
export default function SlideToOrder() {
  const track = useRef<HTMLDivElement>(null);
  const thumb = useRef<HTMLDivElement>(null);
  const start = useRef({ px: 0, x: 0, moved: false });
  const [x, setX] = useState(0);
  const [size, setSize] = useState({ max: 1, thumb: 56 });
  const [dragging, setDragging] = useState(false);
  const [done, setDone] = useState(false);

  const measure = useCallback(() => {
    if (!track.current || !thumb.current) return;
    const t = thumb.current.offsetWidth;
    setSize({ thumb: t, max: track.current.clientWidth - t - PAD * 2 });
  }, []);

  useEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    const reset = () => { setDone(false); setX(0); };
    window.addEventListener("pageshow", reset); // back-button → fresh slider
    return () => { ro.disconnect(); window.removeEventListener("pageshow", reset); };
  }, [measure]);

  const complete = useCallback(() => {
    if (done) return;
    setDone(true);
    setX(size.max);
    navigator.vibrate?.(18);
    setTimeout(() => {
      trackClick("order_online", "slide");
      if (OPEN_IN_NEW_TAB) window.open(ORDER_URL, "_blank", "noopener");
      else window.location.href = ORDER_URL;
    }, 520);
  }, [done, size.max]);

  const onDown = (e: React.PointerEvent) => {
    if (done) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    start.current = { px: e.clientX, x, moved: false };
    setDragging(true);
  };
  const onMove = (e: React.PointerEvent) => {
    if (!dragging) return;
    const dx = e.clientX - start.current.px;
    if (Math.abs(dx) > 6) start.current.moved = true;
    setX(Math.min(size.max, Math.max(0, start.current.x + dx)));
  };
  const onUp = () => {
    if (!dragging) return;
    setDragging(false);
    if (!start.current.moved || x >= size.max * DONE_AT) complete();
    else setX(0);
  };

  const p = size.max > 0 ? x / size.max : 0;
  const motion = dragging ? "none" : `all .5s ${EASE}`;

  return (
    <div
      ref={track}
      role="button"
      tabIndex={0}
      aria-label="Order online"
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && complete()}
      onClick={(e) => { if (e.target === track.current && !done) complete(); }}
      className="slider-glow relative w-full touch-none select-none overflow-hidden rounded-full bg-chaap-red outline-none focus-visible:ring-4 focus-visible:ring-cream/60"
      style={{ padding: PAD, height: "clamp(3.3rem, 7.8dvh, 4.1rem)" }}
    >
      {/* inner bevel: soft top light + bottom shade */}
      <div className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_1px_0_rgba(255,255,255,.22),inset_0_-10px_20px_-12px_rgba(0,0,0,.35)]" />

      {/* progress fill: exactly thumb-sized at rest, full track at the end */}
      <div
        className="pointer-events-none absolute rounded-full bg-gradient-to-r from-white/0 via-white/10 to-white/20"
        style={{ top: PAD, bottom: PAD, left: PAD, width: x + size.thumb, opacity: Math.min(1, p * 4), transition: motion }}
      />

      {/* label, centred in the space right of the thumb */}
      <div
        className="pointer-events-none absolute inset-y-0 flex items-center justify-center"
        style={{ left: PAD + size.thumb, right: PAD, opacity: done ? 0 : Math.max(0, 1 - p * 1.6), transition: dragging ? "none" : "opacity .3s" }}
      >
        <span className="slide-shimmer font-display text-[clamp(1rem,4.6vw,1.3rem)] uppercase tracking-[0.08em]">Order Online</span>
        <svg viewBox="0 0 24 24" className="ml-2 h-4 w-4 text-cream/60" fill="none" aria-hidden>
          <path d="m9 6 6 6-6 6" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      {/* done label, centred left of the parked thumb */}
      <div
        className="pointer-events-none absolute inset-y-0 flex items-center justify-center gap-2"
        style={{ left: PAD, right: PAD + size.thumb, opacity: done ? 1 : 0, transform: done ? "none" : "translateY(6px)", transition: `all .35s ${EASE} .12s` }}
      >
        <span className="font-display text-[clamp(1rem,4.6vw,1.3rem)] uppercase tracking-[0.08em] text-cream">Opening menu</span>
        <span className="flex gap-1" aria-hidden>
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-1.5 w-1.5 animate-bounce rounded-full bg-cream" style={{ animationDelay: `${i * 0.12}s` }} />
          ))}
        </span>
      </div>

      {/* thumb */}
      <div
        ref={thumb}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        className="relative z-10 grid aspect-square h-full cursor-grab place-items-center rounded-full bg-cream text-chaap-red shadow-[0_4px_14px_-2px_rgba(80,10,5,.55),inset_0_-2px_0_rgba(0,0,0,.08)] active:cursor-grabbing"
        style={{ transform: `translateX(${x}px) scale(${dragging ? 1.04 : 1})`, transition: dragging ? "transform .1s" : `transform .5s ${EASE}` }}
      >
        <svg viewBox="0 0 24 24" className="absolute h-[44%] w-[44%] transition-all duration-300" style={{ opacity: done ? 0 : 1, transform: done ? "scale(.5)" : "none" }} fill="none" aria-hidden>
          <path d="m6 6 6 6-6 6M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <svg viewBox="0 0 24 24" className="absolute h-[44%] w-[44%] transition-all duration-300" style={{ opacity: done ? 1 : 0, transform: done ? "none" : "scale(.5)" }} fill="none" aria-hidden>
          <path d="M5 12.5 10 17.5 19 7" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}
