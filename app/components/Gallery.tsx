import Image from "next/image";
import { OPEN_IN_NEW_TAB } from "../config";
import { dishHref, findDish, liveDishes } from "../lib/dishes";
import { Arrow } from "./ui";

/** Photos live in /public/images. Add more by copying a line. `dish` = the menu dish a tap adds to the cart (Petpooja name, or part of it). */
const SHOTS = [
  { src: "/images/skewer-fire.webp", alt: "Soya chaap skewer over open flame", label: "Off the coals", span: "col-span-2 row-span-2", pos: "50% 40%", dish: "Tandoori Soya Chaap Tikka" },
  { src: "/images/wok-fire.webp", alt: "Flames leaping from the wok", label: "Wok-tossed", span: "", pos: "50% 35%", dish: "Soya Chaap Chilli" },
  { src: "/images/wok-flare.webp", alt: "Wok flare in the kitchen", label: "Kitchen heat", span: "", pos: "50% 40%", dish: "Soya Chaap Chilli" },
  { src: "/images/skewer-coals.webp", alt: "Skewer resting above the coals", label: "Charred edges", span: "lg:row-span-2", pos: "50% 45%", dish: "Tandoori Soya Chaap Tikka" },
  { src: "/images/skewer-fire-mobile.webp", alt: "Close-up of a glazed soya chaap skewer", label: "Glazed and smoky", span: "lg:row-span-2", pos: "50% 30%", dish: "Malai Chaap Tikka" },
  { src: "/images/handoff.webp", alt: "Hands sharing a crumbed chaap ball", label: "Made to share", span: "col-span-2", pos: "50% 55%", dish: "Dahi Ke Kebab" },
];

export default async function Gallery() {
  const dishes = await liveDishes();
  return (
    <section id="gallery" className="relative bg-cream px-5 py-20 text-char lg:px-[6vw] lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-4 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.28em] text-chaap-red">
              <span className="h-px w-8 bg-chaap-red" /> Gallery
            </p>
            <h2 className="font-display text-[clamp(2.5rem,7.5vw,4.75rem)] uppercase leading-[0.98]">
              Hot off
              <br />
              the <span className="text-chaap-red">coals.</span>
            </h2>
          </div>
          <p className="max-w-sm text-[clamp(1rem,1.2vw,1.1rem)] leading-relaxed text-char/65">
            Fire, smoke and a whole lot of chaap. Tap any photo to order what you see.
          </p>
        </div>

        <div className="grid grid-flow-dense auto-rows-[clamp(9rem,26vw,11rem)] grid-cols-2 gap-3 lg:auto-rows-[15vw] lg:grid-cols-4 lg:gap-4">
          {SHOTS.map((s) => (
            <a key={s.src} href={dishHref(findDish(dishes, s.dish))} data-track="gallery" {...(OPEN_IN_NEW_TAB ? { target: "_blank", rel: "noopener" } : {})} className={`group relative overflow-hidden rounded-[1.25rem] bg-char-2 text-cream lg:rounded-[1.6rem] ${s.span}`}>
              <Image
                src={s.src}
                alt={s.alt}
                fill
                sizes="(min-width:1024px) 30vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                style={{ objectPosition: s.pos }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0" />
              <span className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-display text-base uppercase tracking-wide lg:bottom-4 lg:left-4 lg:right-4 lg:text-xl">
                {s.label}
                <span className="hidden h-9 w-9 place-items-center rounded-full bg-chaap-red opacity-0 transition-opacity duration-300 group-hover:opacity-100 lg:grid">
                  <Arrow className="h-4 w-4" />
                </span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
