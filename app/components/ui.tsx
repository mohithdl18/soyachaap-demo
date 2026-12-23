import Image from "next/image";
import { BRAND, HERO_RATING, OPEN_IN_NEW_TAB, ORDER_BENEFITS, ORDER_URL, PROOF, WHATSAPP_URL, WHATSAPP_VOICE_NOTE } from "../config";

export const linkProps = {
  href: ORDER_URL,
  ...(OPEN_IN_NEW_TAB ? { target: "_blank", rel: "noopener" } : {}),
};

export const TICKER = ["Since 2021", "Charcoal Tandoor", "Vegan & Jain Options", "Up to 50 g Protein a Plate"];

// Deterministic ember particles (no hydration mismatch)
const EMBERS = Array.from({ length: 18 }, (_, i) => ({
  left: (i * 37) % 100,
  size: 2 + (i % 4),
  delay: (i * 0.7) % 9,
  duration: 7 + (i % 5) * 1.6,
}));

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M4 12h15m0 0-6-6m6 6-6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Indian vegetarian mark: green square, green dot */
export function VegMark({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={`grid shrink-0 place-items-center rounded-[3px] border-2 border-veg bg-white ${className}`}>
      <span className="h-[45%] w-[45%] rounded-full bg-veg" />
    </span>
  );
}

export function VegPill() {
  return (
    <p className="inline-flex w-fit items-center gap-[clamp(0.5rem,2.5vw,0.75rem)] whitespace-nowrap rounded-full border border-white/15 bg-black/35 py-1.5 pl-1.5 pr-[clamp(0.75rem,3.5vw,1rem)] text-[clamp(9px,2.75vw,10.5px)] font-semibold uppercase tracking-[clamp(0.12em,0.6vw,0.22em)] lg:tracking-[0.22em] text-cream/90 shadow-[0_8px_24px_-10px_rgba(0,0,0,.7),inset_0_1px_0_rgba(255,255,255,.08)] backdrop-blur-md lg:text-[11.5px]">
      <span className="flex items-center rounded-full bg-veg/15 px-3 py-1 text-veg-soft ring-1 ring-veg/40">
        100% Pure Veg
      </span>
      <span className="flex items-center gap-1.5">
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-chaap-red" fill="currentColor" aria-hidden>
          <path d="M13.2 2 4.8 13.4h5.6L9.6 22l8.6-11.6h-5.7L13.2 2Z" />
        </svg>
        High Protein
      </span>
    </p>
  );
}

export function Check() {
  return (
    <svg viewBox="0 0 24 24" className="h-[1em] w-[1em] shrink-0 text-chaap-red" fill="none" aria-hidden>
      <path d="m5 12.5 4.2 4.2L19 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Why order direct (from config) */
export function Benefits({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex flex-col gap-1.5 text-[clamp(0.82rem,3.7vw,0.92rem)] font-medium text-cream/85 lg:flex-row lg:flex-wrap lg:gap-x-6 lg:text-[clamp(0.85rem,1.75dvh,0.95rem)] ${className}`}>
      {ORDER_BENEFITS.map((b) => (
        <li key={b} className="flex items-center gap-2">
          <Check />
          {b}
        </li>
      ))}
    </ul>
  );
}

/** One line of proof (from config) */
export function Proof({ className = "", veg = false }: { className?: string; veg?: boolean }) {
  return (
    <p className={`flex items-center gap-2 whitespace-nowrap text-[clamp(9.5px,2.8vw,10.5px)] font-semibold uppercase tracking-[0.18em] text-cream/45 lg:text-[10.5px] lg:tracking-[0.22em] ${className}`}>
      {PROOF}
      {veg && (
        <>
          <span className="text-cream/25">·</span>
          <span className="flex items-center gap-1.5 text-veg-soft/90">
            <VegMark className="h-3 w-3" />
            Veg
          </span>
        </>
      )}
    </p>
  );
}

export function ChatIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
      <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z" fill="currentColor" />
      <path d="M9.3 7.8c.2 0 .4 0 .6.5l.7 1.6c.1.2 0 .4-.1.6l-.5.6c-.1.1-.2.3 0 .5.5.9 1.4 1.9 2.6 2.5.2.1.4.1.5-.1l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.2.1.4.2.4.4.1.6-.2 1.6-1.3 2-1 .4-2.4.2-4.3-1.2-1.6-1.2-2.6-2.7-2.9-3.6-.4-1.1-.1-2.2.5-2.9.2-.3.5-.4.9-.4Z" fill="#fff" />
    </svg>
  );
}

type BtnSize = "xl" | "lg" | "md" | "sm" | "block" | "round";

const SIZES: Record<BtnSize, string> = {
  // laptop hero
  xl: "h-[clamp(3rem,6.8dvh,4rem)] px-[clamp(1.1rem,1.6vw,1.8rem)] text-[clamp(1rem,2.2dvh,1.45rem)] gap-2.5",
  // section CTAs
  lg: "h-14 px-7 text-xl gap-3",
  // mobile sticky bar
  md: "h-12 px-3 text-[clamp(0.8rem,3.8vw,1.05rem)] gap-1.5",
  // laptop top nav
  sm: "h-10 px-4 text-xs font-semibold !tracking-[0.2em] gap-2",
  // mobile hero, full width
  block: "w-full h-[clamp(2.9rem,6.6dvh,3.4rem)] px-5 text-[clamp(1.05rem,4.6vw,1.3rem)] gap-2.5",
  // mobile hero: perfect circle, same height as the slide-to-order bar beside it
  round: "aspect-square h-[clamp(3.3rem,7.8dvh,4.1rem)] w-[clamp(3.3rem,7.8dvh,4.1rem)] p-0 text-[clamp(1.6rem,4dvh,2rem)]",
};

/** RED: the only "Order Online" button. Goes to ORDER_URL. */
export function OrderOnlineButton({ size = "lg", className = "", pulse = false }: { size?: BtnSize; className?: string; pulse?: boolean }) {
  return (
    <a
      {...linkProps}
      className={`${pulse ? "cta-pulse " : ""}group inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-chaap-red ${size === "sm" ? "font-sans" : "font-display"} uppercase tracking-wide text-cream transition-colors duration-200 hover:bg-chaap-ember focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-cream ${SIZES[size]} ${className}`}
    >
      Order Online
      {size !== "sm" && <Arrow className="h-[0.85em] w-[0.85em] transition-transform group-hover:translate-x-0.5" />}
    </a>
  );
}

/** GREEN: the only "Order on WhatsApp" button. Goes to WHATSAPP_URL. */
export function WhatsAppOrderButton({ size = "lg", className = "" }: { size?: BtnSize; className?: string }) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener"
      aria-label={size === "round" ? "Order on WhatsApp" : undefined}
      className={`inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-whatsapp ${size === "sm" ? "font-sans" : "font-display"} uppercase tracking-wide text-white shadow-[inset_0_1px_0_rgba(255,255,255,.22)] transition-[transform,background-color] duration-200 hover:bg-whatsapp-dark active:scale-[.98] ${SIZES[size]} ${className}`}
    >
      <ChatIcon className={`${size === "round" ? "h-[0.95em] w-[0.95em]" : "h-[1.1em] w-[1.1em]"} shrink-0 [&>path:first-child]:fill-white [&>path:last-child]:fill-whatsapp`} />
      {size !== "round" && "Order on WhatsApp"}
    </a>
  );
}

/**
 * "Or send a voice note…" line, pointing at the green WhatsApp button.
 * point="up-right": arrow curls up to a button above and to the right (mobile, round button)
 * point="up":       arrow points straight up to the button above it (laptop)
 */
export function VoiceNote({ className = "", point = "up" }: { className?: string; point?: "up" | "up-right" }) {
  return (
    <p className={`flex items-center gap-1.5 whitespace-nowrap text-[clamp(0.66rem,3vw,0.8rem)] text-cream/60 lg:text-[clamp(0.76rem,1.55dvh,0.86rem)] ${className}`}>
      {point === "up" && (
        <svg viewBox="0 0 16 16" className="h-[1em] w-[1em] shrink-0 text-whatsapp" fill="none" aria-hidden>
          <path d="M8 14V3m0 0L3.5 7.5M8 3l4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
      <span>{WHATSAPP_VOICE_NOTE}</span>
      {point === "up-right" && (
        <svg viewBox="0 0 30 30" className="-mt-4 h-[2.1em] w-[2.1em] shrink-0 text-whatsapp" fill="none" aria-hidden>
          <path d="M3 26c10 0 18-6 20-19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M18.5 10.5 23 5l3.8 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </p>
  );
}

export function Wordmark() {
  return (
    <a {...linkProps} className="block" aria-label={`${BRAND.name}, order now`}>
      <Image
        src="/images/logo-white.png"
        alt="The Soya Chaap Co., Estd 2021"
        width={1386}
        height={336}
        priority
        className="h-[clamp(2.6rem,6.4dvh,3.3rem)] w-auto lg:h-[clamp(2.8rem,6.2dvh,3.6rem)]"
      />
    </a>
  );
}

export function Tile({ src, alt, label, className = "", priority = false, pos = "center" }: { src: string; alt: string; label: string; className?: string; priority?: boolean; pos?: string }) {
  return (
    <a {...linkProps} className={`group relative block overflow-hidden rounded-[1.6rem] bg-char-2 ${className}`}>
      <Image src={src} alt={alt} fill priority={priority} sizes="(min-width:1024px) 30vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-110" style={{ objectPosition: pos }} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
      <span className="absolute bottom-4 left-4 right-4 flex items-center justify-between font-display text-lg uppercase tracking-wide text-cream xl:text-xl">
        {label}
        <span className="grid h-9 w-9 translate-x-1 place-items-center rounded-full bg-chaap-red opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
          <Arrow className="h-4 w-4" />
        </span>
      </span>
    </a>
  );
}

export function Ticker({ className = "", textClass = "text-[clamp(0.95rem,2dvh,1.35rem)]", gap = "px-5" }: { className?: string; textClass?: string; gap?: string }) {
  const row = [...TICKER, ...TICKER];
  return (
    <a {...linkProps} className={`block overflow-hidden bg-chaap-red text-cream ${className}`} aria-label="Order online">
      <div className="marquee flex w-max items-center whitespace-nowrap">
        {[0, 1].map((k) => (
          <div key={k} className="flex items-center" aria-hidden={k === 1}>
            {row.map((t, i) => (
              <span key={i} className={`flex items-center font-display uppercase tracking-wider ${textClass}`}>
                <span className={gap}>{t}</span>
                <span className="text-char/60">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </a>
  );
}

export function Embers() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {EMBERS.map((e, i) => (
        <span
          key={i}
          className="ember absolute bottom-0 rounded-full bg-chaap-ember blur-[1px]"
          style={{ left: `${e.left}%`, width: e.size, height: e.size, animationDelay: `${e.delay}s`, animationDuration: `${e.duration}s` }}
        />
      ))}
    </div>
  );
}


/** Rating tag: five stars, score and count. Sits on the same left edge as the headline. */
export function RatingTag({ className = "" }: { className?: string }) {
  return (
    <p className={`inline-flex items-center gap-2.5 whitespace-nowrap ${className}`} aria-label={`Rated ${HERO_RATING.rating} out of 5 from ${HERO_RATING.count}`}>
      <span className="flex gap-[2px] text-amber-400" aria-hidden>
        {[0, 1, 2, 3, 4].map((i) => (
          <svg key={i} viewBox="0 0 24 24" className="h-[0.95rem] w-[0.95rem] lg:h-4 lg:w-4" fill="currentColor">
            <path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9L12 2.5Z" />
          </svg>
        ))}
      </span>
      <span className="text-[0.95rem] font-bold leading-none text-cream lg:text-base" aria-hidden>{HERO_RATING.rating}</span>
      <span className="h-3.5 w-px bg-cream/25" aria-hidden />
      <span className="text-[0.8rem] font-medium leading-none text-cream/60 lg:text-sm" aria-hidden>{HERO_RATING.count}</span>
    </p>
  );
}
