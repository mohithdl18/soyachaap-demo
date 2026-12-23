"use client";

import { useEffect, useState } from "react";

// Dine-in page: "Book a table on WhatsApp" mini form + "Save this offer on WhatsApp".
// Both open WhatsApp (orders line) with a ready-made message, so we get the guest's number and can reply.
// The bot reads the message format back (src/whatsapp/tableBooking.ts in the ordering repo): keep the
// "book a table" words and the Guests:/Date:/Time:/Name: lines in step with tableRequest() there.
// Clicks are tracked by Analytics.tsx from the href (lib/track.ts: book_table / save_offer).

const WA = "https://wa.me/918431000378?text=";
const GUESTS = ["2", "3", "4", "5", "6", "8+"];
const TIMES = (() => {
  const out: string[] = [];
  for (let m = 12 * 60; m <= 22 * 60 + 30; m += 30) {
    const h = Math.floor(m / 60);
    const mm = m % 60 ? "30" : "00";
    out.push(`${h > 12 ? h - 12 : h}:${mm} ${h >= 12 ? "PM" : "AM"}`);
  }
  return out;
})();

/** Today + next 4 days, in IST, as "Today (Fri 18 Dec)" style labels. */
function days(): string[] {
  const ist = new Date(Date.now() + 5.5 * 3600_000);
  return Array.from({ length: 5 }, (_, i) => {
    const d = new Date(ist.getTime() + i * 86_400_000);
    const label = d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
    return i === 0 ? `Today (${label})` : i === 1 ? `Tomorrow (${label})` : label;
  });
}

export const SAVE_OFFER_HREF = `${WA}${encodeURIComponent("Hi! Save my GULAB4 dine-in offer")}`;

function Chip({ on, children, onClick }: { on: boolean; children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={`min-h-11 rounded-full border px-4 text-[15px] font-semibold transition-colors ${
        on ? "border-chaap-red bg-chaap-red text-cream" : "border-white/20 bg-white/5 text-cream/85 hover:border-chaap-red"
      }`}
    >
      {children}
    </button>
  );
}

export default function BookTable({ where }: { where: string }) {
  // Dates need the visitor's "now", not the build time: fill them in after the page loads.
  const [dayList, setDayList] = useState<string[]>(["Today", "Tomorrow"]);
  useEffect(() => setDayList(days()), []);
  const [guests, setGuests] = useState("4");
  const [day, setDay] = useState(0);
  const [time, setTime] = useState("8:00 PM");
  const [name, setName] = useState("");

  const msg = [
    "Hi! I'd like to book a table 🍽️",
    `Guests: ${guests}`,
    `Date: ${dayList[day]}`,
    `Time: ${time}`,
    ...(name.trim() ? [`Name: ${name.trim().slice(0, 40)}`] : []),
    ...(guests === "2" || guests === "3" ? [] : ["(Offer code GULAB4)"]),
  ].join("\n");

  return (
    <div data-track={where} className="w-full rounded-[1.5rem] border border-white/10 bg-char-2 p-5 sm:p-7">
      <h2 className="font-display text-2xl uppercase tracking-wide">Book a table</h2>
      <p className="mt-1 text-[15px] text-cream/70">Pick your plan, we confirm on WhatsApp within minutes.</p>

      <p className="mt-5 text-sm font-semibold uppercase tracking-wider text-cream/60">Guests</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {GUESTS.map((g) => (
          <Chip key={g} on={guests === g} onClick={() => setGuests(g)}>{g}</Chip>
        ))}
      </div>

      <p className="mt-5 text-sm font-semibold uppercase tracking-wider text-cream/60">Day</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {dayList.map((d, i) => (
          <Chip key={d} on={day === i} onClick={() => setDay(i)}>{i < 2 ? d.split(" (")[0] : d}</Chip>
        ))}
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-semibold uppercase tracking-wider text-cream/60">Time</span>
          <select
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="mt-2 min-h-12 w-full rounded-xl border border-white/20 bg-char px-3 text-[16px] text-cream"
          >
            {TIMES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="text-sm font-semibold uppercase tracking-wider text-cream/60">Name (optional)</span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={40}
            autoComplete="given-name"
            className="mt-2 min-h-12 w-full rounded-xl border border-white/20 bg-char px-3 text-[16px] text-cream placeholder:text-cream/40"
            placeholder="Your name"
          />
        </label>
      </div>

      <a
        href={`${WA}${encodeURIComponent(msg)}`}
        target="_blank"
        rel="noopener"
        className="mt-6 inline-flex min-h-14 w-full items-center justify-center gap-2.5 rounded-full bg-whatsapp px-8 text-lg font-bold text-char transition-colors hover:bg-whatsapp-dark"
      >
        Book on WhatsApp
      </a>
      <p className="mt-3 text-center text-sm text-cream/60">
        Not sure yet?{" "}
        <a href={SAVE_OFFER_HREF} target="_blank" rel="noopener" className="font-semibold text-cream underline underline-offset-4">
          Save the offer to WhatsApp
        </a>{" "}
        and book later.
      </p>
    </div>
  );
}
