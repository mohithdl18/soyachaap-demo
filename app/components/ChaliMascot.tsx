"use client";

// Santa-in-an-auto mascot for the Chali Meter (supplied artwork, public/images/santa-auto.webp). Sits on the landing screen; tap it for the full Chali Meter card
// (text from the A6 flyer, colours from the flyer: maroon, yellow, cream, black meter panel with cyan figures).
// If the ordering backend has tonight's live price (same /chali.json feed as ChaliMeter.tsx), the card shows it too.
// ChaliMeter.tsx is untouched; this component only reads the same feed.
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { createPortal } from "react-dom";
import { CHALI, ORDER_URL, OPEN_IN_NEW_TAB } from "../config";
import { track } from "../lib/track";
import { WhatsAppOrderButton } from "./ui";

interface Live { show: boolean; low: number; price: number; mrp: number; mrpMax?: number; now: number | null }

const KEY = "tscc-chali-preview"; // same preview word ChaliMeter.tsx stores

/** Our own order page can open on the Chali step; any other order URL is used as is (same rule as ChaliMeter.tsx). */
function chaliOrderLink(preview: string): string {
  try {
    const u = new URL(ORDER_URL);
    const ours = /\/order\/?$/.test(u.pathname) || (u.hostname === "order.thesoyachaapco.in" && u.pathname === "/");
    if (!ours) return ORDER_URL;
    if (preview) u.searchParams.set("chali", preview);
    u.hash = "chali";
    return u.toString();
  } catch {
    return ORDER_URL;
  }
}

/* ───────────────────────── mascot artwork ───────────────────────── */

/** Santa in his auto with the Chali Meter (supplied artwork, background removed: public/images/santa-auto.webp). */
export function SantaAuto({ className = "", priority = false }: { className?: string; priority?: boolean }) {
  return (
    <span className={`ch-bounce block ${className}`}>
      <Image
        src="/images/santa-auto.webp"
        alt=""
        width={635}
        height={640}
        priority={priority}
        sizes="(min-width:1024px) 220px, 45vw"
        className="h-auto w-full select-none"
        draggable={false}
      />
    </span>
  );
}

/* ───────────────────────── small icons for the forecast ───────────────────────── */

function WxIcon({ kind }: { kind: string }) {
  const c = "h-7 w-7 lg:h-8 lg:w-8";
  if (kind === "snow")
    return (
      <svg viewBox="0 0 24 24" className={c} fill="none" stroke="#7FD3FF" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
        <path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 2 3-2M9 20l3-2 3 2" />
      </svg>
    );
  if (kind === "rain")
    return (
      <svg viewBox="0 0 24 24" className={c} fill="none" aria-hidden>
        <path d="M7 15a4 4 0 0 1-.6-8 5.5 5.5 0 0 1 10.6 1.6A3.5 3.5 0 0 1 17 15Z" fill="#cfd8e3" />
        <path d="M8 18l-1 3M12 18l-1 3M16 18l-1 3" stroke="#7FD3FF" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  if (kind === "cloud-sun")
    return (
      <svg viewBox="0 0 24 24" className={c} fill="none" aria-hidden>
        <circle cx="15.5" cy="8.5" r="4.5" fill="#F5C518" />
        <path d="M6 19a3.6 3.6 0 0 1-.5-7.2 5 5 0 0 1 9.7 1.4A3 3 0 0 1 15 19Z" fill="#e8edf3" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" className={c} fill="none" aria-hidden>
      <circle cx="12" cy="12" r="5" fill="#F5C518" />
      <path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1" stroke="#F5C518" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/* ───────────────────────── the card ───────────────────────── */

function ChaliCard({ live, link, onClose }: { live: Live | null; link: string; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    closeRef.current?.focus();
    // Laptop: the spinning "Order online" cursor (OrderCursor.tsx) only shows over the landing section.
    // Tell it the pointer is now over this card so it hides straight away instead of on the next mouse move.
    closeRef.current?.dispatchEvent(new MouseEvent("mousemove", { bubbles: true, clientX: -9999, clientY: -9999 }));
  }, []);

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center p-3 sm:items-center" role="dialog" aria-modal="true" aria-labelledby="chali-title">
      <div className="ch-fade absolute inset-0 bg-black/65 backdrop-blur-[2px]" onClick={onClose} aria-hidden />

      <div className="ch-pop relative flex max-h-[92dvh] w-full max-w-[26rem] flex-col overflow-hidden rounded-[1.75rem] bg-[#7a1424] text-cream shadow-[0_30px_80px_-20px_rgba(0,0,0,.8)] ring-1 ring-white/10">
        {/* fairy lights */}
        <svg viewBox="0 0 400 24" className="pointer-events-none absolute inset-x-0 top-0 h-6 w-full" preserveAspectRatio="none" aria-hidden>
          <path d="M0 4 Q50 18 100 6 T200 6 T300 6 T400 4" stroke="#3b0b13" strokeWidth="1.2" fill="none" />
          {[18, 52, 86, 120, 154, 188, 222, 256, 290, 324, 358, 392].map((x, i) => (
            <circle key={x} cx={x} cy={i % 2 ? 9 : 12} r="2.6" fill="#ffe9a8" className="ch-twinkle" style={{ animationDelay: `${(i % 4) * 0.35}s` }} />
          ))}
        </svg>

        <button
          ref={closeRef}
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-black/25 text-cream/90 transition-colors hover:bg-black/40"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>

        <div className="overflow-y-auto overscroll-contain">
          {/* header */}
          <div className="relative px-5 pb-4 pt-8 text-center">
            <SantaAuto className="mx-auto -mb-1 w-[8.5rem]" />
            <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.24em] text-[#F5C518]/90">❄ Chali Meter · ಚಳಿ</p>
            <h2 id="chali-title" className="mt-1.5 font-display text-[2rem] uppercase leading-[1] tracking-wide text-[#F5C518]">
              {CHALI.title}
            </h2>
            <p className="mt-2 text-[0.95rem] font-semibold text-cream">{CHALI.tagline}</p>
          </div>

          {/* meter */}
          <div className="mx-4 rounded-2xl border-2 border-[#F5C518] bg-[#141010] p-3 shadow-[inset_0_2px_10px_rgba(0,0,0,.6)]">
            <div className="grid grid-cols-4 divide-x divide-white/10">
              {CHALI.forecast.map((f) => (
                <div key={f.temp} className="flex flex-col items-center gap-1.5 px-1 py-1.5">
                  <WxIcon kind={f.icon} />
                  <span className="text-[0.8rem] font-bold text-[#7FD3FF]">{f.temp}</span>
                  <span className="font-display text-[1.45rem] leading-none text-cream">{f.price}</span>
                </div>
              ))}
            </div>
          </div>
          <p className="mx-4 mt-2.5 text-center text-[0.8rem] font-semibold text-cream/85">{CHALI.formula}</p>

          {/* live tonight */}
          {live && (
            <div className="mx-4 mt-3 flex items-center justify-between gap-3 rounded-xl bg-black/25 px-4 py-2.5">
              <span className="flex items-center gap-2 text-[0.8rem] font-semibold">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#ff4d4d]" />
                Tonight in Arekere{live.now != null ? `, ${Math.round(live.now)}°C now` : ""}
              </span>
              <span className="whitespace-nowrap font-display text-xl text-[#F5C518]">
                {live.low}°C = ₹{live.price} <s className="font-sans text-xs font-medium text-cream/50">₹{live.mrpMax ?? live.mrp}</s>
              </span>
            </div>
          )}

          {/* pick your tikka */}
          <div className="mt-4 bg-cream px-5 py-4 text-center text-[#7a1424]">
            <p className="font-display text-[1.35rem] uppercase leading-none tracking-wide">
              Pick your tikka · {CHALI.pieces}
            </p>
            <ul className="mt-3 flex flex-wrap justify-center gap-1.5">
              {CHALI.options.map((o) => (
                <li key={o} className="rounded-full bg-[#7a1424] px-3 py-1 text-[0.82rem] font-bold text-cream">{o}</li>
              ))}
            </ul>
            <p className="mt-2.5 text-[0.78rem] font-medium text-[#7a1424]/80">{CHALI.rule}</p>
          </div>

          {/* first order */}
          <div className="flex items-center justify-between gap-3 bg-[#F5C518] px-5 py-3.5 text-[#7a1424]">
            <div>
              <p className="text-[0.72rem] font-extrabold uppercase tracking-[0.14em]">{CHALI.firstOrder.kicker}</p>
              <p className="font-display text-[2rem] uppercase leading-none">{CHALI.firstOrder.big}</p>
              <p className="text-[0.82rem] font-semibold">{CHALI.firstOrder.small}</p>
            </div>
            <svg viewBox="0 0 24 24" className="h-11 w-11 shrink-0" fill="none" stroke="#7a1424" strokeWidth="1.6" strokeLinecap="round" aria-hidden>
              <path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 2 3-2M9 20l3-2 3 2M4 9.5l.5 3.2-3 1.3M20 9.5l-.5 3.2 3 1.3" />
            </svg>
          </div>

          {/* actions */}
          <div className="space-y-2.5 px-4 pb-4 pt-4">
            <a
              href={link}
              {...(OPEN_IN_NEW_TAB ? { target: "_blank", rel: "noopener" } : {})}
              onClick={() => track("chali", "mascot-order")}
              className="flex h-[3.25rem] w-full items-center justify-center gap-2 rounded-full bg-chaap-red font-display text-xl uppercase tracking-wide text-cream shadow-[0_10px_24px_-12px_rgba(0,0,0,.6)] transition-colors hover:bg-chaap-ember"
            >
              Order Online
              <svg viewBox="0 0 24 24" className="h-[0.85em] w-[0.85em]" fill="none" aria-hidden>
                <path d="M4 12h15m0 0-6-6m6 6-6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <WhatsAppOrderButton size="lg" className="h-[3.25rem] w-full" />
            <div className="pt-1 text-center text-[0.72rem] leading-relaxed text-cream/60">
              {CHALI.footer.map((l) => (
                <p key={l}>{l}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── mascot button + pop-up ───────────────────────── */

export default function ChaliMascot({ api = "", className = "", bubble = "top" }: { api?: string; className?: string; bubble?: "top" | "top-right" }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [live, setLive] = useState<Live | null>(null);
  const [preview, setPreview] = useState("");
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setMounted(true), []);

  // Tonight's live price, if the backend has it (read-only; same feed ChaliMeter.tsx uses).
  useEffect(() => {
    if (!api) return;
    let k = "";
    try {
      k = localStorage.getItem(KEY) ?? new URLSearchParams(window.location.search).get("chali") ?? "";
    } catch {
      /* private mode */
    }
    setPreview(k);
    fetch(`${api}/chali.json${k ? `?k=${encodeURIComponent(k)}` : ""}`)
      .then((r) => r.json())
      .then((j: Live) => setLive(j?.show ? j : null))
      .catch(() => undefined);
  }, [api]);

  const close = useCallback(() => {
    setOpen(false);
    btnRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  return (
    <>
      <style>{`
        @keyframes chBounce{0%,100%{transform:translateY(0) rotate(0)}25%{transform:translateY(-2px) rotate(-.6deg)}50%{transform:translateY(0) rotate(0)}75%{transform:translateY(-1.5px) rotate(.5deg)}}
        @keyframes chTwinkle{0%,100%{opacity:1}50%{opacity:.35}}
        @keyframes chBubble{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
        @keyframes chFade{from{opacity:0}}
        @keyframes chPop{from{opacity:0;transform:translateY(24px) scale(.97)}}
        .ch-bounce{transform-origin:50% 90%;animation:chBounce 1.6s ease-in-out infinite}
        .ch-twinkle{animation:chTwinkle 1.6s ease-in-out infinite}
        .ch-bubble{animation:chBubble 2.4s ease-in-out infinite}
        .ch-fade{animation:chFade .25s ease-out}
        .ch-pop{animation:chPop .38s cubic-bezier(.22,1,.36,1)}
        @media (prefers-reduced-motion: reduce){.ch-bounce,.ch-twinkle,.ch-bubble,.ch-pop,.ch-fade{animation:none}}
      `}</style>

      <div className={className}>
      <button
        ref={btnRef}
        type="button"
        onClick={() => {
          setOpen(true);
          track("chali", "mascot");
        }}
        aria-haspopup="dialog"
        aria-label="Chali Meter: the colder Bengaluru gets, the less you pay. Open details"
        className="group relative block w-full cursor-pointer outline-none"
      >
        {/* speech bubble */}
        <span
          className={`ch-bubble pointer-events-none absolute z-10 whitespace-nowrap rounded-full bg-[#F5C518] px-2.5 py-1 text-[10.5px] font-extrabold uppercase tracking-[0.08em] text-[#7a1424] shadow-[0_6px_16px_-6px_rgba(0,0,0,.6)] lg:px-3 lg:text-[11.5px] ${
            bubble === "top-right" ? "-top-6 right-1" : "-top-6 left-1/2 -translate-x-1/2"
          }`}
        >
          ❄ Check the Chali Meter
        </span>
        <span className="block transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-[1.04] group-focus-visible:scale-[1.04]">
          <SantaAuto priority className="w-full drop-shadow-[0_10px_18px_rgba(0,0,0,.5)]" />
        </span>
        <span className="pointer-events-none absolute inset-0 rounded-3xl ring-cream/70 group-focus-visible:ring-2" />
      </button>
      </div>

      {mounted && open && createPortal(<ChaliCard live={live} link={chaliOrderLink(preview)} onClose={close} />, document.body)}
    </>
  );
}
