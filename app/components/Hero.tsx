import Image from "next/image";
import SlideToOrder from "../SlideToOrder";
import ChaliMascot from "./ChaliMascot";
import { Benefits, Embers, OrderOnlineButton, Proof, RatingTag, Tile, Ticker, VoiceNote, WhatsAppOrderButton, Wordmark, linkProps } from "./ui";

/** The original single-screen hero. Pinned in place while the sections below scroll over it. */
export default function Hero({ api = "" }: { api?: string }) {
  return (
    <div className="grain relative h-dvh w-full overflow-hidden bg-char">
      {/* The page's only H1 (for Google and screen readers). The big visual headlines below repeat it. */}
      <h1 className="sr-only">The Soya Chaap Co.: big hunger? Eat protein. Pure veg soya chaap in Arekere, Bannerghatta Road, Bengaluru</h1>

      {/* ───────────────────── MOBILE / TABLET (< lg) ───────────────────── */}
      <section className="relative flex h-full flex-col lg:hidden">
        {/* full-bleed photo: tapping anywhere on it orders */}
        <a {...linkProps} className="absolute inset-0" aria-label="Order online">
          <Image src="/images/skewer-fire-mobile.webp" alt="Soya chaap skewer over the tandoor flames" fill priority sizes="100vw" className="kenburns-soft object-cover object-[28%_top]" />
          {/* light shade behind the logo only */}
          <div className="absolute inset-x-0 top-0 h-[20%] bg-gradient-to-b from-char/70 to-transparent" />
          {/* fade into the text area, keeps the skewer clear above it */}
          <div className="absolute inset-x-0 bottom-0 h-[54%] bg-gradient-to-t from-char via-char/88 via-55% to-transparent" />
        </a>
        <Embers />

        <header className="relative z-10 flex items-center justify-center px-5 pt-[max(1rem,env(safe-area-inset-top))]">
          <Wordmark />
        </header>

        <div className="relative z-10 mt-auto flex flex-col px-5 pb-[clamp(0.75rem,2dvh,1.1rem)]">
          <div className="relative">
            {/* Chali Meter mascot: parked above the headline, over the photo */}
            <ChaliMascot api={api} bubble="top-right" className="absolute -right-1 bottom-[calc(100%+0.5rem)] w-[min(50vw,24dvh)]" />
            <p aria-hidden className="fit-headline font-display uppercase">
              Big hunger?
              <br />
              Eat <span className="text-chaap-red">protein.</span>
            </p>
          </div>
          <RatingTag className="mt-[clamp(0.5rem,1.3dvh,0.75rem)]" />

          <Benefits className="mt-[clamp(0.75rem,2dvh,1.1rem)]" />

          {/* one line: red slide-to-order (about 80%) + round green WhatsApp (about 20%) */}
          <div className="mt-[clamp(0.75rem,2dvh,1.1rem)] flex items-center gap-2.5">
            <div className="min-w-0 flex-1">
              <SlideToOrder />
            </div>
            <WhatsAppOrderButton size="round" />
          </div>

          {/* voice-note line sits under the green button, arrow pointing up at it */}
          <VoiceNote point="up-right" className="mt-1.5 items-end justify-end pr-[calc(clamp(3.3rem,7.8dvh,4.1rem)/2_-_0.5rem)]" />

          <Proof veg className="mt-[clamp(0.55rem,1.4dvh,0.8rem)]" />
        </div>

        {/* thin moving strip, edge to edge, clears the home indicator */}
        <Ticker
          className="relative z-10 pb-[env(safe-area-inset-bottom)]"
          textClass="py-[5px] text-[0.78rem] leading-none tracking-[0.12em]"
          gap="px-3.5"
        />
      </section>

      {/* ───────────────────── LAPTOP / DESKTOP (≥ lg) ───────────────────── */}
      <section className="relative hidden h-full flex-col lg:flex">
        {/* red heat glow */}
        <div className="pointer-events-none absolute -left-40 bottom-0 h-[70dvh] w-[60vw] rounded-full bg-chaap-red/25 blur-[140px]" />
        <Embers />

        <header className="relative z-10 flex items-center justify-between px-[4vw] pt-[clamp(1rem,3dvh,2rem)]">
          <Wordmark />
          <nav className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-cream/70">
            <WhatsAppOrderButton size="sm" />
            <OrderOnlineButton size="sm" />
          </nav>
        </header>

        <div className="relative z-10 grid min-h-0 flex-1 grid-cols-12 gap-[2.5vw] px-[4vw] py-[clamp(1rem,3.5dvh,2.5rem)]">
          {/* copy */}
          <div className="col-span-6 flex min-h-0 flex-col justify-center pr-[2vw]">
            <div className="relative w-fit">
              <p aria-hidden className="fit-headline font-display uppercase">
                Big hunger?
                <br />
                Eat <span className="text-chaap-red">protein.</span>
              </p>
              {/* Chali Meter mascot: driving in beside the headline */}
              <ChaliMascot api={api} bubble="top" className="absolute bottom-[-0.4rem] left-[calc(100%+1rem)] w-[clamp(140px,13vw,220px)]" />
            </div>
            <RatingTag className="mt-[clamp(0.8rem,2dvh,1.2rem)]" />

            <p className="mt-[clamp(0.9rem,2.4dvh,1.4rem)] max-w-[30rem] text-[clamp(0.92rem,1.9dvh,1.08rem)] leading-relaxed text-cream/70">
              Soya chaap loaded with plant protein, charred on the tandoor and finished with butter and smoke. Up to 50 g of
              protein a plate.
            </p>

            <Benefits className="mt-[clamp(0.9rem,2.4dvh,1.4rem)]" />

            {/* buttons on row 1; the voice-note line sits under the green button (column 2) */}
            <div className="mt-[clamp(1rem,2.8dvh,1.6rem)] grid w-fit grid-cols-[auto_auto] items-center justify-items-start gap-x-3 gap-y-2.5">
              <OrderOnlineButton size="xl" pulse />
              <WhatsAppOrderButton size="xl" />
              <VoiceNote point="up" className="col-start-2 pl-3" />
            </div>

            <Proof veg className="mt-[clamp(0.9rem,2.2dvh,1.3rem)]" />
          </div>

          {/* photo bento: every tile orders */}
          <div className="relative col-span-6 grid min-h-0 grid-cols-5 grid-rows-2 gap-[1.2vw]">
            <Tile src="/images/skewer-fire.webp" alt="Soya chaap skewer over open flame" label="Protein, off the coals" className="col-span-3 row-span-2" priority pos="50% 40%" />
            <Tile src="/images/wok-fire.webp" alt="Flames leaping from the kitchen wok" label="Wok-tossed" className="col-span-2" pos="50% 35%" />
            <Tile src="/images/handoff.webp" alt="Hands sharing a crisp crumbed chaap ball" label="Made to share" className="col-span-2" pos="50% 55%" />
          </div>
        </div>

        <Ticker className="relative z-10 py-[clamp(0.45rem,1.3dvh,0.8rem)]" />
      </section>
    </div>
  );
}
