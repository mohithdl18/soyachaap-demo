/**
 * Live dish data from our ordering backend (Tejas 17 Dec: "pull pending images from Petpooja; clicks on food
 * images add that item to cart and open the order"). GET <ORDERING_API_URL>/order/dishes.json lists every dish on
 * the Petpooja menu with its id, price and photo. Refreshed every 10 minutes; if it can't be reached the site
 * shows the photos and links from config.ts as before.
 */
import { ORDER_URL, ORDERING_API_URL } from "../config";

export type LiveDish = { id: string; name: string; price: number; simple: boolean; img?: string };

export async function liveDishes(): Promise<LiveDish[]> {
  if (!ORDERING_API_URL) return [];
  try {
    const r = await fetch(`${ORDERING_API_URL}/order/dishes.json`, { next: { revalidate: 600 }, signal: AbortSignal.timeout(8000) });
    if (!r.ok) return [];
    const b = (await r.json()) as { dishes?: LiveDish[] };
    return Array.isArray(b.dishes) ? b.dishes : [];
  } catch {
    return [];
  }
}

const norm = (s: string) => s.toLowerCase().split("|")[0]!.replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();

/** The Petpooja dish for a website dish name ("A & B" → A). Exact name first, then the shortest name containing it. */
export function findDish(dishes: LiveDish[], name: string): LiveDish | undefined {
  const want = norm(name.split("&")[0]!);
  if (!want) return undefined;
  const exact = dishes.find((d) => norm(d.name) === want);
  if (exact) return exact;
  return dishes.filter((d) => norm(d.name).includes(want)).sort((a, b) => norm(a.name).length - norm(b.name).length)[0];
}

/** Where a tap on this dish goes: our order page with the dish added, or the plain order link. */
export function dishHref(d?: LiveDish): string {
  if (!d) return ORDER_URL;
  const u = ORDER_URL.replace(/\/$/, "");
  // Our menu: https://order.thesoyachaapco.in (its front page is the menu, Tejas 17 Dec) or .../order. Not the Petpooja storefront.
  if (/\/order$/.test(u)) return `${u}?add=${encodeURIComponent(d.id)}`;
  if (/^https:\/\/order\.thesoyachaapco\.in$/.test(u)) return `${u}/?add=${encodeURIComponent(d.id)}`;
  return ORDER_URL;
}
