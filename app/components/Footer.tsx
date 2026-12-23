import Image from "next/image";
import Link from "next/link";
import { BRAND, CONTACT, FSSAI_LICENSE, SOCIAL } from "../config";
import { Arrow, OrderOnlineButton, VegMark, VoiceNote, WhatsAppOrderButton } from "./ui";

const SOCIAL_LABELS: Record<keyof typeof SOCIAL, string> = {
  instagram: "Instagram",
  facebook: "Facebook",
  youtube: "YouTube",
  zomato: "Zomato",
  swiggy: "Swiggy",
};

function Pin({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
    </svg>
  );
}

function ColTitle({ children }: { children: React.ReactNode }) {
  return <h3 className="mb-4 text-[11px] font-bold uppercase tracking-[0.26em] text-chaap-red">{children}</h3>;
}

export default function Footer() {
  const socials = (Object.keys(SOCIAL) as (keyof typeof SOCIAL)[]).filter((k) => SOCIAL[k]);
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="relative bg-[#0b0605] text-cream">
      {/* last call */}
      <div className="border-b border-white/10 px-5 py-16 lg:px-[6vw] lg:py-24">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="font-display text-[clamp(2.75rem,9vw,6rem)] uppercase leading-[0.95]">
            Hungry
            <br />
            <span className="text-chaap-red">yet?</span>
          </h2>
          <div className="flex w-full flex-col gap-3 sm:w-auto">
            <div className="flex flex-col gap-3 sm:flex-row">
              <OrderOnlineButton size="lg" pulse />
              <WhatsAppOrderButton size="lg" />
            </div>
            <VoiceNote className="justify-center sm:justify-end" />
          </div>
        </div>
      </div>

      {/* ── location: map + address + hours ── */}
      <div className="border-b border-white/10 px-5 py-14 lg:px-[6vw] lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* map */}
          <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-char-2 lg:col-span-7 lg:rounded-[2rem]">
            <iframe
              title="Map: The Soya Chaap Co., Arekere, Bengaluru"
              src={`https://maps.google.com/maps?q=${CONTACT.lat},${CONTACT.lng}&z=16&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-64 w-full border-0 sm:h-80 lg:h-full lg:min-h-[24rem]"
            />
            <a
              href={CONTACT.mapsPlaceUrl}
              target="_blank"
              rel="noopener"
              className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-char/90 px-4 py-2.5 text-sm font-semibold text-cream shadow-lg backdrop-blur transition-colors hover:bg-chaap-red lg:bottom-5 lg:left-5"
            >
              <Pin className="h-4 w-4 text-chaap-red" />
              Open in Google Maps
            </a>
          </div>

          {/* details */}
          <div className="flex flex-col lg:col-span-5 lg:justify-center">
            <ColTitle>Visit us</ColTitle>
            <address className="text-[1.05rem] not-italic leading-relaxed text-cream/90 lg:text-lg">
              {CONTACT.address.map((l) => (
                <span key={l} className="block">{l}</span>
              ))}
            </address>

            <dl className="mt-7 grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
              {CONTACT.hours.map((h) => (
                <div key={h.label}>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cream/45">{h.label}</dt>
                  <dd className="mt-1 text-[15px] text-cream/90">{h.time}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
              <a
                href={CONTACT.mapsUrl}
                target="_blank"
                rel="noopener"
                className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-cream px-6 text-base font-bold text-char transition-colors hover:bg-chaap-red hover:text-cream"
              >
                <Pin className="h-5 w-5 text-chaap-red group-hover:text-cream" />
                Get directions
              </a>
              <a
                href={CONTACT.phoneHref}
                className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full border border-white/20 px-6 text-base font-bold text-cream transition-colors hover:border-chaap-red hover:bg-chaap-red"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 text-chaap-red group-hover:text-cream" fill="currentColor" aria-hidden>
                  <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z" />
                </svg>
                {CONTACT.phoneDisplay}
              </a>
            </div>
            <p className="mt-2.5 text-xs text-cream/45">Phone is for calls only. For orders, use WhatsApp.</p>
            {CONTACT.email && (
              <a href={`mailto:${CONTACT.email}`} className="mt-3 block text-[15px] text-cream/85 hover:text-chaap-red">{CONTACT.email}</a>
            )}
          </div>
        </div>
      </div>

      {/* ── brand, order, follow ── */}
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12 lg:px-[6vw] lg:py-16 xl:px-0">
        <div className="sm:col-span-2 lg:col-span-1">
          <Image src="/images/logo-white.png" alt={`${BRAND.name}, Estd 2021`} width={1386} height={336} className="h-12 w-auto" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/60">
            Tandoor-fired soya chaap, gourmet mushrooms and paneer. Packed with plant protein. Proudly pure vegetarian.
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-xs text-cream/55">
            {CONTACT.extras.map((x) => (
              <li key={x} className="flex items-center gap-1.5"><span className="h-1 w-1 rounded-full bg-chaap-red" />{x}</li>
            ))}
          </ul>
          <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-veg/40 bg-veg/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-veg-soft">
            <VegMark className="h-3.5 w-3.5" /> 100% Pure Veg
          </span>
        </div>

        <div>
          <ColTitle>Order</ColTitle>
          <div className="flex w-full max-w-[17rem] flex-col gap-2.5">
            <OrderOnlineButton size="md" className="w-full !px-6" />
            <WhatsAppOrderButton size="md" className="w-full !px-6" />
          </div>
        </div>

        <div>
          <ColTitle>Follow us</ColTitle>
          <ul className="flex flex-wrap gap-2">
            {socials.map((k) => (
              <li key={k}>
                <a
                  href={SOCIAL[k]}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-white/15 px-4 text-sm font-semibold transition-colors hover:border-chaap-red hover:bg-chaap-red"
                >
                  {SOCIAL_LABELS[k]}
                  <Arrow className="h-3.5 w-3.5 -rotate-45" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 px-5 py-6 pb-[calc(1.5rem+env(safe-area-inset-bottom)+5rem)] lg:px-[6vw] lg:pb-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 text-xs text-cream/45 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-1 sm:flex-row sm:gap-4">
            <p>© {year} {BRAND.name} All rights reserved.</p>
            {FSSAI_LICENSE && <p>FSSAI Lic. No. {FSSAI_LICENSE}</p>}
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/menu" className="py-1 text-cream/70 hover:text-cream">Menu</Link>
            <Link href="/privacy" className="py-1 text-cream/70 hover:text-cream">Privacy Policy</Link>
            <Link href="/terms" className="py-1 text-cream/70 hover:text-cream">Terms</Link>
            <p>
              Website by{" "}
              <a href="https://creocreators.in" target="_blank" rel="noopener" className="text-cream/70 hover:text-cream">
                Creo Creators
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
