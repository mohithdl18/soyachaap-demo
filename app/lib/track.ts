/**
 * Click tracking for GA4, Meta Pixel and Microsoft Clarity.
 * Each tool only loads when its id is set (see app/components/Analytics.tsx),
 * so with no ids set this does nothing.
 */
type W = Window & {
  gtag?: (...a: unknown[]) => void;
  fbq?: (...a: unknown[]) => void;
  clarity?: (...a: unknown[]) => void;
};

export type ClickKind = "order_online" | "order_whatsapp" | "book_table" | "save_offer" | "call" | "directions" | "zomato" | "swiggy" | "instagram" | "facebook" | "chali";

/** Work out what an outbound link is, from its href. null = not tracked. */
export function kindFromHref(href: string, orderUrl: string): ClickKind | null {
  if (!href) return null;
  if (orderUrl && href.startsWith(orderUrl)) return "order_online";
  if (/wa\.me|whatsapp\.com/.test(href)) {
    // Dine-in page messages (components/BookTable.tsx)
    let text = "";
    try {
      text = decodeURIComponent(/[?&]text=([^&]*)/.exec(href)?.[1] ?? "");
    } catch {
      /* malformed link text: treat as a normal WhatsApp link */
    }
    if (/book a table/i.test(text)) return "book_table";
    if (/save my .*dine-?in offer/i.test(text)) return "save_offer";
    return "order_whatsapp";
  }
  if (href.startsWith("tel:")) return "call";
  if (/google\.[a-z.]+\/maps|maps\.app\.goo\.gl|goo\.gl\/maps/.test(href)) return "directions";
  if (href.includes("zomato.com")) return "zomato";
  if (href.includes("swiggy.com")) return "swiggy";
  if (href.includes("instagram.com")) return "instagram";
  if (href.includes("facebook.com")) return "facebook";
  return null;
}

export function track(kind: ClickKind, where = "") {
  if (typeof window === "undefined") return;
  const w = window as W;
  try {
    // GA4: one event, kind as a parameter. Mark "order_click" as a key event in GA4.
    if (kind === "book_table" || kind === "save_offer") {
      // GA4: mark "book_table" as a key event. Meta: Schedule (booking) / Lead (saved offer).
      w.gtag?.("event", kind, { placement: where, transport_type: "beacon" });
      w.fbq?.("track", kind === "book_table" ? "Schedule" : "Lead", { content_name: kind });
      w.clarity?.("event", kind);
      return;
    }
    if (kind === "order_online" || kind === "order_whatsapp") {
      w.gtag?.("event", "order_click", { channel: kind === "order_online" ? "online" : "whatsapp", placement: where, transport_type: "beacon" });
    } else {
      w.gtag?.("event", "outbound_click", { link_type: kind, placement: where, transport_type: "beacon" });
    }
    // Meta Pixel: WhatsApp and call = standard "Contact"; online order = custom "OrderOnlineClick".
    if (kind === "order_whatsapp" || kind === "call") w.fbq?.("track", "Contact", { content_name: kind });
    else if (kind === "order_online") w.fbq?.("trackCustom", "OrderOnlineClick");
    // Clarity: custom event, filterable in recordings.
    w.clarity?.("event", kind);
  } catch {
    /* never let tracking break a click */
  }
}
