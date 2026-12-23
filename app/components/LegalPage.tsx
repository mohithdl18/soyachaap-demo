import Image from "next/image";
import Link from "next/link";
import { BRAND, CONTACT } from "../config";
import { OrderOnlineButton, WhatsAppOrderButton } from "./ui";

/** Shared layout for /privacy and /terms */
export default function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <div className="min-h-dvh bg-char text-cream">
      <header className="sticky top-0 z-20 border-b border-white/10 bg-char/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-5 py-3">
          <Link href="/" aria-label="Back to home">
            <Image src="/images/logo-white.png" alt={BRAND.name} width={1386} height={336} className="h-9 w-auto" priority />
          </Link>
          <div className="hidden items-center gap-2 sm:flex">
            <WhatsAppOrderButton size="sm" />
            <OrderOnlineButton size="sm" />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 py-14 lg:py-20">
        <Link href="/" className="text-sm font-semibold text-cream/60 hover:text-cream">← Back to home</Link>
        <h1 className="mt-6 font-display text-[clamp(2.6rem,8vw,4.5rem)] uppercase leading-[0.95]">{title}</h1>
        <p className="mt-3 text-sm text-cream/50">Last updated: {updated}</p>
        <div className="legal mt-10 space-y-8 text-[1.02rem] leading-relaxed text-cream/80">{children}</div>
      </main>

      <footer className="border-t border-white/10 px-5 py-8 text-xs text-cream/45">
        <div className="mx-auto flex max-w-3xl flex-col gap-3 sm:flex-row sm:justify-between">
          <p>
            {BRAND.name}, {CONTACT.address.join(", ")}
          </p>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-cream">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-cream">Terms</Link>
          </div>
        </div>
      </footer>

      {/* mobile order bar */}
      <div className="sticky bottom-0 z-20 grid grid-cols-2 gap-1.5 border-t border-white/10 bg-char/90 p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-xl sm:hidden">
        <OrderOnlineButton size="md" className="min-w-0" />
        <WhatsAppOrderButton size="md" className="min-w-0" />
      </div>
    </div>
  );
}

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-3 font-display text-2xl uppercase tracking-wide text-cream">{title}</h2>
      <div className="space-y-3 [&_a]:text-cream [&_a]:underline [&_a]:decoration-chaap-red [&_a]:underline-offset-4 [&_li]:ml-5 [&_ul]:list-disc [&_ul]:space-y-1.5">
        {children}
      </div>
    </section>
  );
}
