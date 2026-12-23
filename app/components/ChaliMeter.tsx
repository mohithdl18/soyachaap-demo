"use client";

// Chali Meter (Tejas 22 Dec): "the colder the Bengaluru night, the cheaper the chaap". A floating counter on every page;
// tap it for today's card, then "Pick your chaap" opens our own order page on the choose-your-chaap step (no WhatsApp
// detour: Tejas "why direct to whatsapp again if they are at the site"). Numbers come from the ordering backend
// (/chali.json). While the backend has it on test numbers only, it shows only on links with ?chali=<preview word>.
import { useEffect, useRef, useState } from "react";
import { ORDER_URL } from "../config";
import { track } from "../lib/track";

interface Chali {
  show: boolean; low: number; source: string; sourceText: string; now: number | null; nowAt: string | null;
  rate: number; dish: string; mrp: number; mrpMax?: number; price: number; credit: string;
}

const KEY = "tscc-chali-preview";

/** Our photo menu (…/order) can open on the Chali step; the old Petpooja storefront can't. */
function orderLink(preview: string): string | null {
  try {
    const u = new URL(ORDER_URL);
    // Same rule as lib/dishes.ts: .../order, or order.thesoyachaapco.in whose front page is the menu (query + #hash survive its redirect).
    const ours = /\/order\/?$/.test(u.pathname) || (u.hostname === "order.thesoyachaapco.in" && u.pathname === "/");
    if (!ours) return null;
    if (preview) u.searchParams.set("chali", preview);
    u.hash = "chali";
    return u.toString();
  } catch {
    return null;
  }
}

/** api = ORDERING_API_URL, passed from the server page (a server-only variable is not in the browser bundle). */
export default function ChaliMeter({ api }: { api: string }) {
  const [c, setC] = useState<Chali | null>(null);
  const [open, setOpen] = useState(false);
  const [deg, setDeg] = useState(0);
  const [preview, setPreview] = useState("");
  // Phone: on the hero the bottom-right spot covers "Order on WhatsApp", so the pill sits top-right (under the logo)
  // and drops to the bottom once the page is scrolled (above the mobile order bar). Desktop: always bottom-right.
  const [top, setTop] = useState(true);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!api) return;
    let k = "";
    try {
      const q = new URLSearchParams(window.location.search).get("chali");
      if (q) localStorage.setItem(KEY, q.slice(0, 60));
      k = localStorage.getItem(KEY) ?? "";
    } catch {
      /* private mode: no preview memory */
    }
    setPreview(k);
    const load = () =>
      fetch(`${api}/chali.json${k ? `?k=${encodeURIComponent(k)}` : ""}`)
        .then((r) => r.json())
        .then((j: Chali) => {
          setC(j?.show ? j : null);
          // While previewing, every link to our order site carries the preview word, so the counter is there too.
          if (j?.show && k) {
            document.querySelectorAll<HTMLAnchorElement>("a[href]").forEach((a) => {
              try {
                const u = new URL(a.href);
                if (u.origin === new URL(ORDER_URL).origin && !u.searchParams.has("chali")) { u.searchParams.set("chali", k); a.href = u.toString(); }
              } catch { /* not a URL */ }
            });
          }
        })
        .catch(() => undefined);
    void load();
    const t = setInterval(load, 5 * 60_000); // the live chip ("Arakere now") follows the outlet temperature
    return () => clearInterval(t);
  }, [api]);

  useEffect(() => {
    const on = () => setTop(window.scrollY < window.innerHeight * 0.25);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // The "live counter": on open the degree rolls down to today's number and the price with it.
  useEffect(() => {
    if (!open || !c) return;
    let v = c.low + 9;
    setDeg(v);
    timer.current = setInterval(() => {
      v -= 1;
      setDeg(v);
      if (v <= c.low && timer.current) clearInterval(timer.current);
    }, 70);
    return () => { if (timer.current) clearInterval(timer.current); };
  }, [open, c]);

  if (!c) return null;
  const link = orderLink(preview);
  const wa = `https://wa.me/918431000378?text=${encodeURIComponent("Aaj ka Chali price?")}`;
  const shown = open ? deg : c.low;
  const price = Math.min(c.mrp, Math.max(0, Math.round(shown * c.rate)));
  const knob = Math.max(0, Math.min(100, ((open ? c.low : 26) - 10) / 16 * 100));
  const mins = c.nowAt ? Math.round((Date.now() - Date.parse(c.nowAt)) / 60000) : null;

  return (
    <>
      <style>{`@keyframes chin{from{transform:translateY(30px);opacity:0}}@keyframes chp{0%{box-shadow:0 0 0 0 rgba(255,77,77,.6)}60%{box-shadow:0 0 0 6px rgba(255,77,77,0)}}`}</style>
      {open && <div onClick={() => setOpen(false)} className="fixed inset-0 z-[60] bg-black/50" aria-hidden="true" />}
      {open && (
        <div role="dialog" aria-label="Chali Meter" className="fixed inset-x-3 bottom-[max(1rem,env(safe-area-inset-bottom))] z-[61] mx-auto max-w-md font-sans text-white" style={{ animation: "chin .4s cubic-bezier(.22,1,.36,1)" }}>
          <div className="relative overflow-hidden rounded-[22px] p-4 shadow-2xl" style={{ background: "radial-gradient(120% 140% at 0% 0%,#3B6FB6 0%,#1E3F7A 45%,#13234A 100%)" }}>
            <button onClick={() => setOpen(false)} aria-label="Close" className="absolute right-3 top-3 h-8 w-8 rounded-full bg-white/15 text-lg leading-8">✕</button>
            <div className="flex items-center gap-3 pr-10 text-[11px] font-extrabold uppercase tracking-[0.14em]">
              <span>❄ Chali Meter <span className="ml-1 tracking-normal opacity-80">ಚಳಿ</span></span>
              {c.now != null && (
                <span className="flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-[11px] normal-case tracking-normal">
                  <span className="h-[7px] w-[7px] rounded-full bg-[#FF4D4D]" style={{ animation: "chp 1.4s infinite" }} />Arakere now {Math.round(c.now)}°C
                </span>
              )}
            </div>
            <div className="mt-3 flex items-center gap-3">
              <div className="flex items-start font-display text-[64px] leading-[.9] tabular-nums">{shown}<small className="mt-1 text-2xl">°C</small></div>
              <div className="text-2xl opacity-70">=</div>
              <div>
                <div className="text-[12.5px] opacity-85">{c.dish}</div>
                <div className="flex items-baseline gap-2"><b className="font-display text-[44px] leading-none text-[#FFD84D]">₹{price}</b><s className="text-sm opacity-60">₹{c.mrp}</s></div>
                <div className="text-[11.5px] opacity-80">Today&apos;s price, set by {c.sourceText}</div>
              </div>
            </div>
            <div className="relative mx-0.5 mb-1 mt-4 h-2 rounded-full" style={{ background: "linear-gradient(90deg,#7FD3FF,#BFE6FF 40%,#FFD9A0 70%,#FF7A45)" }}>
              <i className="absolute top-1/2 -ml-[9px] -mt-[9px] h-[18px] w-[18px] rounded-full border-[3px] border-[#1E3F7A] bg-white transition-[left] duration-1000" style={{ left: `${knob}%` }} />
            </div>
            <div className="flex justify-between text-[10px] opacity-70">{[10, 14, 18, 22, 26].map((d) => <span key={d}>{d}°</span>)}</div>
            <p className="mt-3 text-[12.5px] leading-snug"><b>Har degree thand = ₹{c.rate} sasta.</b><br />Any chaap tikka plate · 1 per number per day · valid till 1 AM{mins != null && mins < 180 ? ` · updated ${mins < 2 ? "just now" : `${mins} min ago`}` : ""}</p>
            <a href={link ?? wa} onClick={() => track("chali", link ?? wa)} className="mt-3 block rounded-2xl bg-[#D62828] py-3.5 text-center text-base font-extrabold shadow-[0_6px_16px_rgba(214,40,40,.45)]">
              Pick your chaap at ₹{Math.min(c.mrp, Math.round(c.low * c.rate))} ›
            </a>
            <div className="mt-2 text-right text-[9px] opacity-50">{c.credit}</div>
          </div>
        </div>
      )}
      {/* Tejas 22 Dec: "chali meter to be seen on landing properly, should shrink to small box floating on scrolling".
          At the top of the page: a big card (phone: under the logo; desktop: bottom-right). Once scrolled: the small floating box. */}
      {!open && top && (
        <div
          className="fixed inset-x-3 top-[72px] z-[55] mx-auto max-w-sm rounded-[20px] p-3.5 text-white shadow-[0_10px_28px_rgba(19,35,74,.5)] lg:inset-x-auto lg:bottom-6 lg:right-6 lg:top-auto lg:w-[340px]"
          style={{ background: "radial-gradient(120% 140% at 0% 0%,#3B6FB6 0%,#1E3F7A 45%,#13234A 100%)", animation: "chin .5s cubic-bezier(.22,1,.36,1)" }}
        >
          <button onClick={() => setOpen(true)} className="block w-full text-left" aria-label={`Chali Meter: ${c.low}°C today, chaap at ₹${c.price} instead of ₹${c.mrpMax ?? c.mrp}`}>
            <div className="flex items-center justify-between gap-2 text-[10.5px] font-extrabold uppercase tracking-[0.13em]">
              <span>❄ Chali Meter <span className="tracking-normal opacity-80">ಚಳಿ</span></span>
              {c.now != null && (
                <span className="flex items-center gap-1.5 rounded-full bg-white/15 px-2 py-0.5 text-[10.5px] normal-case tracking-normal">
                  <span className="h-[6px] w-[6px] rounded-full bg-[#FF4D4D]" style={{ animation: "chp 1.4s infinite" }} />Arakere now {Math.round(c.now)}°C
                </span>
              )}
            </div>
            <div className="mt-1.5 flex items-baseline gap-2">
              <span className="font-display text-[40px] leading-none">{c.low}°C</span>
              <span className="text-xl opacity-70">=</span>
              <span className="font-display text-[40px] leading-none text-[#FFD84D]">₹{c.price}</span>
              <s className="text-sm opacity-60">₹{c.mrpMax ?? c.mrp}</s>
            </div>
            <div className="mt-1 text-[12px] opacity-90">Any chaap tikka · har degree thand = ₹{c.rate} sasta · 1 per number per day</div>
          </button>
          <a href={link ?? wa} onClick={() => track("chali", link ?? wa)} className="mt-2.5 block rounded-xl bg-[#D62828] py-2.5 text-center text-[15px] font-extrabold">
            Pick your chaap at ₹{c.price} ›
          </a>
        </div>
      )}
      {!open && !top && (
        <button
          onClick={() => setOpen(true)}
          aria-label={`Chali Meter: ${c.low}°C today, chaap at ₹${c.price} instead of ₹${c.mrpMax ?? c.mrp}`}
          className="fixed bottom-[calc(5.5rem+env(safe-area-inset-bottom))] right-3 z-[55] flex items-center gap-2 rounded-full py-2 pl-2 pr-3.5 text-sm font-extrabold text-white shadow-[0_8px_20px_rgba(19,35,74,.45)] lg:bottom-6 lg:right-6"
          style={{ background: "linear-gradient(135deg,#2D5BA0,#13234A)", animation: "chin .45s cubic-bezier(.22,1,.36,1)" }}
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15">❄</span>
          {/* Tejas 22 Dec: "17 degree = 170 rupee people will not understand": show the usual price struck through. */}
          <span>{c.low}°C · <span className="text-[#FFD84D]">₹{c.price}</span> <s className="text-xs font-semibold opacity-70">₹{c.mrpMax ?? c.mrp}</s></span>
          <span className="h-[7px] w-[7px] rounded-full bg-[#FF4D4D]" style={{ animation: "chp 1.4s infinite" }} />
        </button>
      )}
    </>
  );
}

