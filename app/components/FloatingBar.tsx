"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { OrderOnlineButton, WhatsAppOrderButton } from "./ui";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#must-try", label: "Must Try" },
  { href: "#gallery", label: "Gallery" },
  { href: "#reviews", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];


/**
 * Appears once the hero is mostly covered, so ordering is always one tap away.
 * Laptop: slim top navigation. Mobile: order bar pinned to the bottom.
 */
export default function FloatingBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.75);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const motion = `transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${show ? "translate-y-0 opacity-100" : "pointer-events-none opacity-0"}`;

  return (
    <>
      {/* ── Laptop: top nav ── */}
      <header className={`fixed inset-x-0 top-0 z-50 hidden px-[3vw] pt-4 lg:block ${motion} ${show ? "" : "-translate-y-full"}`}>
        <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-char/80 py-2.5 pl-6 pr-2.5 shadow-[0_12px_40px_-12px_rgba(0,0,0,.6)] backdrop-blur-xl">
          <a href="#top" aria-label="Back to top">
            <Image src="/images/logo-white.png" alt="The Soya Chaap Co." width={1386} height={336} className="h-8 w-auto" />
          </a>
          <ul className="flex items-center gap-8 text-xs font-semibold uppercase tracking-[0.2em] text-cream/70">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition-colors hover:text-cream">{l.label}</a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <WhatsAppOrderButton size="sm" />
            <OrderOnlineButton size="sm" />
          </div>
        </nav>
      </header>

      {/* ── Mobile: bottom order bar ── */}
      <div className={`fixed inset-x-0 bottom-0 z-50 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden ${motion} ${show ? "" : "translate-y-full"}`}>
        <div className="grid grid-cols-2 gap-1.5 rounded-full border border-white/10 bg-char/85 p-1.5 shadow-[0_-8px_40px_-8px_rgba(0,0,0,.7)] backdrop-blur-xl">
          <OrderOnlineButton size="md" className="min-w-0" />
          <WhatsAppOrderButton size="md" className="min-w-0" />
        </div>
      </div>
    </>
  );
}
