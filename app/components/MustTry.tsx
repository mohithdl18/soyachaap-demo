import Image from "next/image";
import { MUST_TRY, PERFECT_WITH, type Dish } from "../config";
import { OPEN_IN_NEW_TAB } from "../config";
import { dishHref, findDish, liveDishes, type LiveDish } from "../lib/dishes";
import { Arrow, OrderOnlineButton } from "./ui";

/** Shown until a real dish photo is added in config.ts */
function PhotoPlaceholder({ n }: { n: number }) {
  return (
    <div aria-hidden className="absolute inset-0 grid place-items-center bg-[linear-gradient(145deg,#2b1814_0%,#1a0e0b_70%)]">
      <svg viewBox="0 0 24 24" className="h-9 w-9 text-chaap-red/35 lg:h-12 lg:w-12" fill="currentColor">
        <path d="M12 2c.5 3.2 3.5 5 3.5 8.6 0 1.4-.5 2.5-1.3 3.3.2-2-1-3.2-2.2-4.4-.3 2.3-2.6 3.3-2.6 6 0 1.4.8 2.6 2 3.3-3.2-.4-5.9-3-5.9-6.6C5.5 7.4 11 6.2 12 2Z" />
      </svg>
      <span className="absolute bottom-2 right-3 font-display text-sm leading-none tracking-wider text-cream/25 lg:bottom-4 lg:right-5 lg:text-base">
        {String(n).padStart(2, "0")}
      </span>
    </div>
  );
}

function DishCard({ dish, n, live }: { dish: Dish; n: number; live?: LiveDish }) {
  // Our own photo first (config.ts), else the Petpooja photo from the ordering backend.
  const photo = dish.image || live?.img;
  return (
    <a
      href={dishHref(live)}
      data-track="must-try"
      {...(OPEN_IN_NEW_TAB ? { target: "_blank", rel: "noopener" } : {})}
      className="group flex items-center gap-4 rounded-[1.25rem] border border-white/[0.07] bg-white/[0.03] p-2.5 pr-4 transition-colors hover:border-chaap-red/50 hover:bg-white/[0.06] lg:flex-col lg:items-stretch lg:gap-0 lg:rounded-[1.6rem] lg:p-0"
    >
      {/* photo */}
      <div className="relative aspect-square w-[5.75rem] shrink-0 overflow-hidden rounded-[0.9rem] lg:aspect-[4/3] lg:w-full lg:rounded-none lg:rounded-t-[1.6rem]">
        {dish.image ? (
          <Image src={dish.image} alt={dish.name} fill sizes="(min-width:1024px) 30vw, 96px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
        ) : photo ? (
          // eslint-disable-next-line @next/next/no-img-element -- Petpooja's photo host resizes on the fly
          <img src={photo} alt={dish.name} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        ) : (
          <PhotoPlaceholder n={n} />
        )}
        {dish.tag && (
          <span aria-hidden className="absolute left-4 top-4 hidden rounded-full bg-cream/95 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.16em] text-chaap-red lg:block">
            {dish.tag}
          </span>
        )}
      </div>

      {/* text */}
      <div className="min-w-0 flex-1 lg:flex lg:flex-col lg:p-6">
        {dish.tag && (
          <span className="mb-1 inline-block text-[10px] font-bold uppercase tracking-[0.16em] text-chaap-red lg:hidden">
            {dish.tag}
          </span>
        )}
        <h3 className="font-display text-[1.1rem] uppercase leading-tight tracking-wide lg:text-[1.45rem]">{dish.name}</h3>
        <p className="mt-1 text-[0.85rem] leading-snug text-cream/60 lg:mt-2 lg:text-[0.95rem] lg:leading-relaxed">{dish.line}</p>
        <span className="mt-4 hidden items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-chaap-red lg:mt-auto lg:flex lg:pt-5">
          Order online <Arrow className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
      <Arrow className="h-4 w-4 shrink-0 text-chaap-red lg:hidden" />
    </a>
  );
}

export default async function MustTry() {
  const dishes = await liveDishes();
  return (
    <section id="must-try" className="relative bg-char-2 px-5 py-20 text-cream lg:px-[6vw] lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-4 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.28em] text-chaap-red">
              <span className="h-px w-8 bg-chaap-red" /> Menu
            </p>
            <h2 className="font-display text-[clamp(2.5rem,7.5vw,4.75rem)] uppercase leading-[0.98]">
              Must <span className="text-chaap-red">try.</span>
            </h2>
          </div>
          <p className="max-w-sm text-[clamp(1.05rem,1.3vw,1.25rem)] leading-relaxed text-cream/70">
            Start with the tandoor. That&apos;s where it all began.
          </p>
        </div>

        <ol className="grid gap-3 lg:grid-cols-3 lg:gap-5">
          {MUST_TRY.map((d, i) => (
            <li key={d.name} className="flex">
              <div className="w-full [&>a]:h-full">
                <DishCard dish={d} n={i + 1} live={findDish(dishes, d.name)} />
              </div>
            </li>
          ))}
        </ol>

        {/* Perfect with */}
        <div className="mt-14 lg:mt-20">
          <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.28em] text-cream/60">
            <span className="h-px w-8 bg-cream/40" /> Perfect with
          </p>
          <ul className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0">
            {PERFECT_WITH.map((x) => {
              const meal = x.name.toLowerCase().startsWith("make it a meal");
              return (
                <li key={x.name} className="w-[62%] shrink-0 snap-start sm:w-[40%] lg:w-auto">
                  <a
                    href={dishHref(findDish(dishes, x.name.replace(/\s*₹\d+$/, "")))}
                    data-track="perfect-with"
                    {...(OPEN_IN_NEW_TAB ? { target: "_blank", rel: "noopener" } : {})}
                    className={`block h-full rounded-2xl p-4 transition-colors lg:p-5 ${
                      meal ? "bg-chaap-red text-cream hover:bg-chaap-ember" : "border border-white/10 bg-white/[0.04] hover:border-chaap-red/50"
                    }`}
                  >
                    <p className="font-display text-lg uppercase leading-tight tracking-wide">{x.name}</p>
                    <p className={`mt-1.5 text-sm leading-snug ${meal ? "text-cream/85" : "text-cream/60"}`}>{x.line}</p>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mt-12 flex justify-center lg:mt-16">
          <OrderOnlineButton size="lg" pulse />
        </div>
      </div>
    </section>
  );
}
