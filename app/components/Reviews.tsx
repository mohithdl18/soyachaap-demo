import { GOOGLE_REVIEWS_URL, RATINGS, REVIEWS } from "../config";
import { Arrow } from "./ui";

function Stars({ n = 5, className = "" }: { n?: number; className?: string }) {
  return (
    <span className={`flex gap-0.5 ${className}`} aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 24 24" className={`h-4 w-4 ${i < n ? "fill-current" : "fill-current opacity-25"}`} aria-hidden>
          <path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9L12 2.5Z" />
        </svg>
      ))}
    </span>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="relative overflow-hidden bg-chaap-red px-5 py-20 text-cream lg:px-[6vw] lg:py-28">
      {/* giant quote mark */}
      <svg aria-hidden viewBox="0 0 64 48" className="pointer-events-none absolute -right-4 top-8 w-[13rem] fill-black/[0.07] lg:right-[4vw] lg:top-14 lg:w-[16rem]">
        <path d="M0 48V29.6C0 12.4 8.6 2.6 25.8 0l2.6 7.4C19.2 9.6 14.8 15 14.6 23.6H27V48H0Zm36.6 0V29.6C36.6 12.4 45.2 2.6 62.4 0L65 7.4c-9.2 2.2-13.6 7.6-13.8 16.2h12.4V48H36.6Z" />
      </svg>

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.28em] text-cream/80">
              <span className="h-px w-8 bg-cream/80" /> Reviews
            </p>
            <h2 className="font-display text-[clamp(2.5rem,7.5vw,4.75rem)] uppercase leading-[0.98]">
              What Bengaluru
              <br />
              <span className="text-char">says.</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            {RATINGS.map((r) => (
              <div key={r.platform} className="flex items-center gap-3 rounded-2xl bg-black/15 px-4 py-3 backdrop-blur-sm lg:px-5 lg:py-4">
                <span className="font-display text-4xl leading-none lg:text-5xl">{r.rating}</span>
                <div>
                  <p className="text-sm font-bold">{r.platform}</p>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-cream/75">{r.count}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-5 lg:overflow-visible lg:px-0">
          {REVIEWS.map((r, i) => (
            <figure
              key={i}
              className="flex w-[82%] shrink-0 snap-start flex-col justify-between rounded-[1.5rem] bg-cream p-6 text-char shadow-[0_20px_40px_-20px_rgba(0,0,0,.45)] lg:w-auto lg:p-8"
            >
              <div>
                {r.stars ? <Stars n={r.stars} className="text-chaap-red" /> : <span className="block h-4 font-display text-4xl leading-[0.6] text-chaap-red">&ldquo;</span>}
                <blockquote className="mt-4 text-[1.05rem] leading-relaxed text-char/85 lg:text-lg">&ldquo;{r.text}&rdquo;</blockquote>
              </div>
              <figcaption className="mt-6 flex items-center justify-between gap-3 border-t border-char/10 pt-4">
                <span>
                  <span className="block font-semibold">{r.name}</span>
                  {r.dish && <span className="block text-xs text-char/55">Ordered: {r.dish}</span>}
                </span>
                <span className="shrink-0 rounded-full bg-char/5 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-char/60">{r.source}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <a
          href={GOOGLE_REVIEWS_URL}
          target="_blank"
          rel="noopener"
          className="group mt-10 inline-flex items-center gap-3 rounded-full border-2 border-cream/80 px-6 py-3.5 text-sm font-bold uppercase tracking-[0.16em] transition-colors hover:bg-cream hover:text-chaap-red"
        >
          Read all reviews on Google
          <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </section>
  );
}
