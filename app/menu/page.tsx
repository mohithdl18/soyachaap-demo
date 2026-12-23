import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BookTable from "../components/BookTable";
import Footer from "../components/Footer";
import RestaurantSchema from "../components/RestaurantSchema";
import { VegPill } from "../components/ui";
import { BRAND, ORDER_URL } from "../config";

// The printed dine-in menu (v61, on tables from 19 Dec 2026) as 12 page images + a PDF.
// This is the page Google, Zomato and the other listings link to as "Menu".
// To change the menu: replace public/images/menu/page-NN.webp and public/menu/TSCC-dine-in-menu.pdf.
export const metadata: Metadata = {
  title: `Menu | ${BRAND.name}, Arekere, Bannerghatta Road`,
  description:
    "The full dine-in menu of The Soya Chaap Co.: soya chaap from the tandoor, platters, curries, Jain dishes, kulchas and breads. 100% pure veg in Arekere, Bengaluru.",
  alternates: { canonical: "/menu" },
};

const PAGES = Array.from({ length: 12 }, (_, i) => `/images/menu/page-${String(i + 1).padStart(2, "0")}.webp`);
const PDF = "/menu/TSCC-dine-in-menu.pdf";

export default function MenuPage() {
  return (
    <>
      <RestaurantSchema />
      <main className="relative bg-char text-cream">
        <section className="px-5 pb-8 pt-12 lg:px-[6vw] lg:pt-16">
          <div className="mx-auto flex max-w-5xl flex-col gap-5">
            <Link href="/" className="self-start">
              <Image src="/images/logo-white.png" alt={BRAND.name} width={1386} height={336} className="h-9 w-auto lg:h-11" />
            </Link>
            <VegPill />
            <h1 className="font-display text-[clamp(2.4rem,8vw,4.5rem)] uppercase leading-[0.95]">Our menu</h1>
            <p className="max-w-xl text-[1.05rem] leading-relaxed text-cream/80">
              The same menu you get at our tables. Prices are dine-in prices. Tap a page to open it full size.
            </p>
            <div data-track="menu-top" className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
              <a
                href={ORDER_URL}
                className="inline-flex min-h-14 items-center justify-center rounded-full bg-chaap-red px-8 text-lg font-bold text-cream shadow-lg transition-colors hover:bg-chaap-red-deep"
              >
                Order online
              </a>
              <Link
                href="#book"
                className="inline-flex min-h-14 items-center justify-center rounded-full border border-white/25 bg-black/30 px-8 text-lg font-bold text-cream transition-colors hover:border-chaap-red hover:bg-chaap-red"
              >
                Book a table
              </Link>
              <a
                href={PDF}
                download
                className="inline-flex min-h-14 items-center justify-center rounded-full border border-white/25 px-8 text-lg font-bold text-cream/90 transition-colors hover:border-cream"
              >
                Download PDF
              </a>
            </div>
          </div>
        </section>

        <section className="px-5 pb-16 lg:px-[6vw]">
          <ol className="mx-auto grid max-w-5xl gap-5 sm:grid-cols-2">
            {PAGES.map((src, i) => (
              <li key={src}>
                <a href={src} target="_blank" rel="noopener" className="block overflow-hidden rounded-[1rem] border border-white/10 bg-char-2">
                  <Image
                    src={src}
                    alt={`${BRAND.name} menu, page ${i + 1} of ${PAGES.length}`}
                    width={1100}
                    height={1544}
                    sizes="(min-width: 640px) 32rem, 100vw"
                    priority={i < 2}
                    className="h-auto w-full"
                  />
                </a>
              </li>
            ))}
          </ol>
        </section>

        <section id="book" className="scroll-mt-4 px-5 pb-16 lg:px-[6vw]">
          <div className="mx-auto max-w-2xl">
            <BookTable where="menu-book" />
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
}
