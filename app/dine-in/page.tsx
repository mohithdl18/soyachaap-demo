import type { Metadata } from "next";
import Image from "next/image";
import BookTable, { SAVE_OFFER_HREF } from "../components/BookTable";
import Footer from "../components/Footer";
import RestaurantSchema from "../components/RestaurantSchema";
import Reviews from "../components/Reviews";
import { VegPill } from "../components/ui";
import { BRAND, CONTACT, DINEIN_OFFER, DINEIN_REASONS, HERO_RATING } from "../config";

// Landing page for dine-in ads (Google Ads final URL: /dine-in). Main actions: book on WhatsApp, directions, call.
export const metadata: Metadata = {
  title: `Dine in at ${BRAND.name} | Pure Veg Soya Chaap, Arekere, Bannerghatta Road`,
  description:
    "Charcoal-tandoor soya chaap, platters and North Indian curries. 100% pure veg with garden seating, open 12 Noon to 11 PM in Arekere, Bannerghatta Road, Bengaluru.",
  alternates: { canonical: "/dine-in" },
};

const dineHours = CONTACT.hours.find((h) => h.label === "Dine-in")?.time ?? "";

function PinIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
    </svg>
  );
}

function PhoneIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z" />
    </svg>
  );
}

function VisitButtons({ where, book = false }: { where: string; book?: boolean }) {
  return (
    <div data-track={where} className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
      {book && (
        <a
          href="#book"
          className="inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-whatsapp px-8 text-lg font-bold text-char shadow-lg transition-colors hover:bg-whatsapp-dark"
        >
          Book a table
        </a>
      )}
      <a
        href={CONTACT.mapsUrl}
        target="_blank"
        rel="noopener"
        className="inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-chaap-red px-8 text-lg font-bold text-cream shadow-lg transition-colors hover:bg-chaap-red-deep"
      >
        <PinIcon className="h-5 w-5" />
        Get directions
      </a>
      <a
        href={CONTACT.phoneHref}
        className="inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full border border-white/25 bg-black/30 px-8 text-lg font-bold text-cream backdrop-blur transition-colors hover:border-chaap-red hover:bg-chaap-red"
      >
        <PhoneIcon className="h-5 w-5 text-chaap-red" />
        Call us
      </a>
    </div>
  );
}

export default function DineInPage() {
  return (
    <>
      <RestaurantSchema />
      <main className="relative bg-char text-cream">
        {/* hero */}
        <section className="relative isolate overflow-hidden">
          <Image
            src="/images/dinein-platter.webp"
            alt="Soya chaap platter on a table at The Soya Chaap Co."
            fill
            priority
            sizes="100vw"
            className="-z-10 object-cover opacity-45"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-char/40 via-char/70 to-char" />
          <div className="mx-auto flex min-h-[88svh] max-w-5xl flex-col justify-end gap-6 px-5 pb-14 pt-10 lg:justify-center lg:px-[6vw]">
            <Image src="/images/logo-white.png" alt={BRAND.name} width={1386} height={336} className="h-10 w-auto self-start lg:h-12" />
            <VegPill />
            <h1 className="font-display text-[clamp(2.6rem,10vw,5.5rem)] uppercase leading-[0.95]">
              Dine in at
              <br />
              <span className="text-chaap-red">The Soya Chaap Co.</span>
            </h1>
            <p className="max-w-xl text-[1.05rem] leading-relaxed text-cream/85 lg:text-lg">
              Tandoor-charred soya chaap, sharing platters and North Indian curries in {BRAND.location}.
            </p>
            <ul className="flex flex-col gap-1.5 text-[15px] font-medium text-cream/90">
              <li>Open daily, {dineHours}</li>
              <li>★ {HERO_RATING.rating} from {HERO_RATING.count}</li>
            </ul>
            {DINEIN_OFFER && (
              <p className="w-fit rounded-2xl border border-chaap-red/50 bg-chaap-red/15 px-4 py-3 text-[15px] font-semibold text-cream">
                {DINEIN_OFFER}
              </p>
            )}
            <VisitButtons where="dinein-hero" book />
            <a href={SAVE_OFFER_HREF} target="_blank" rel="noopener" data-track="dinein-hero" className="w-fit text-[15px] font-semibold text-cream/80 underline underline-offset-4 hover:text-cream">
              Not today? Save this offer to WhatsApp
            </a>
          </div>
        </section>

        {/* booking */}
        <section id="book" className="scroll-mt-4 px-5 pt-12 lg:px-[6vw] lg:pt-16">
          <div className="mx-auto max-w-2xl">
            <BookTable where="dinein-book" />
          </div>
        </section>

        {/* reasons */}
        <section className="px-5 py-14 lg:px-[6vw] lg:py-20">
          <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2">
            {DINEIN_REASONS.map((r) => (
              <div key={r.title} className="rounded-[1.25rem] border border-white/10 bg-char-2 p-6">
                <h2 className="font-display text-xl uppercase tracking-wide">{r.title}</h2>
                <p className="mt-2 text-[15px] leading-relaxed text-cream/75">{r.line}</p>
              </div>
            ))}
          </div>
          <div className="relative mx-auto mt-10 aspect-[3/2] max-w-5xl overflow-hidden rounded-[1.5rem]">
            <Image src="/images/dinein-tandoori.webp" alt="Tandoori soya chaap tikka" fill sizes="(min-width: 1024px) 64rem, 100vw" className="object-cover" />
          </div>
          <div className="mx-auto mt-10 flex max-w-5xl justify-center">
            <VisitButtons where="dinein-mid" />
          </div>
        </section>

        <Reviews />
        <Footer />
      </main>
    </>
  );
}
