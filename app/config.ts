// ─────────────────────────────────────────────────────────────
//  Edit these before going live.
// ─────────────────────────────────────────────────────────────

/**
 * Public address of this website (SEO, sitemap, WhatsApp/Facebook share previews).
 * On Vercel this automatically uses the project's live production domain
 * (your custom domain once it's connected, otherwise the .vercel.app address),
 * so share previews always point at a URL that actually works.
 */
const DEFAULT_SITE_URL = "https://thesoyachaapco.in";
// Railway: set NEXT_PUBLIC_SITE_URL to the live domain once it's connected; until then the
// service's Railway domain (RAILWAY_PUBLIC_DOMAIN) is used, so previews point at a working URL.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "") ||
  (process.env.RAILWAY_PUBLIC_DOMAIN ? `https://${process.env.RAILWAY_PUBLIC_DOMAIN}` : DEFAULT_SITE_URL);

/**
 * RED "ORDER ONLINE" buttons go here.
 * Default: our own menu, https://order.thesoyachaapco.in/order
 */
// Tejas 17 Dec: our own photo menu (https://order.thesoyachaapco.in/order) once Railway variable
// NEXT_PUBLIC_ORDER_URL is set to it; until then the Petpooja storefront.
// 23 Dec: every Order Online link now goes to our own menu by default (the variable can still override it).
export const ORDER_URL = (process.env.NEXT_PUBLIC_ORDER_URL || "").trim() || "https://order.thesoyachaapco.in/order";

/** Our ordering backend, for live dish photos and ids (app/lib/dishes.ts). Railway variable ORDERING_API_URL; "off" = don't use. */
const rawApi = (process.env.ORDERING_API_URL ?? "https://config.thesoyachaapco.in").trim().replace(/\/$/, "");
export const ORDERING_API_URL = /^off$/i.test(rawApi) ? "" : rawApi;

/**
 * GREEN "ORDER ON WHATSAPP" buttons go here (orders line, NOT the calls number).
 * The phone number for calls is CONTACT.phoneDisplay further down.
 */
export const WHATSAPP_URL = "https://wa.me/918431000378?text=Hi%2C%20I%20want%20to%20order";

/** Line shown under the green WhatsApp button in the hero and "Hungry yet?" */
export const WHATSAPP_VOICE_NOTE = "Or send a voice note in Kannada, Hindi or English.";

/** Open the order site in a new tab? Same tab converts better on mobile. */
export const OPEN_IN_NEW_TAB = false;

/**
 * OFFER LINE (hero, above the buttons). Editable WITHOUT a code change:
 * Railway → website service → Variables → NEXT_PUBLIC_HERO_OFFER
 *   - not set            → shows the default below
 *   - any text           → shows that text
 *   - "off"              → hides the offer line
 * Railway rebuilds by itself after you save a variable (about 2 minutes).
 */
const DEFAULT_OFFER = "30% off your first order on WhatsApp";
const rawOffer = (process.env.NEXT_PUBLIC_HERO_OFFER ?? DEFAULT_OFFER).trim();
export const HERO_OFFER = ["off", "hide", "none", ""].includes(rawOffer.toLowerCase()) ? "" : rawOffer;

/**
 * ANALYTICS ids (Railway variables, no code change). Empty = that tool is not loaded.
 *   NEXT_PUBLIC_GA4_ID        e.g. G-XXXXXXXXXX
 *   NEXT_PUBLIC_META_PIXEL_ID digits only
 *   NEXT_PUBLIC_CLARITY_ID    Microsoft Clarity project id
 * Clicks on order / WhatsApp / call / map links are reported to each (app/lib/track.ts).
 */
export const ANALYTICS = {
  ga4: (process.env.NEXT_PUBLIC_GA4_ID ?? "").trim(),
  pixel: (process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "").trim(),
  clarity: (process.env.NEXT_PUBLIC_CLARITY_ID ?? "").trim(),
};

/** Delivery line, shown next to the offer. */
export const DELIVERY_LINE = "Free delivery above ₹899 (within 3 km)";

/** Lines with a tick above the order buttons in the hero (offer hidden when switched off). */
export const ORDER_BENEFITS = [DELIVERY_LINE, HERO_OFFER].filter(Boolean);

/** One line of proof, shown under/next to the order buttons. */
export const PROOF = "Estd 2021 · 5 years in Arekere";

export const BRAND = {
  name: "The Soya Chaap Co.",
  location: "Arekere · Bannerghatta Road",
  city: "Bengaluru",
};

// ─────────────────────────────────────────────────────────────
//  Footer: contact, location, socials (from Zomato, Swiggy and their website)
// ─────────────────────────────────────────────────────────────

export const CONTACT = {
  phoneDisplay: "+91 82965 09493",
  phoneHref: "tel:+918296509493",
  /** Leave "" to hide (none listed publicly) */
  email: "",
  address: ["No. 1, Raghavendra Layout", "Kothanur Main Road, Arekere", "Opp. Aaradhana School, Bannerghatta Road", "Bengaluru 560076"],
  /** Map pin of the outlet */
  lat: 12.8846,
  lng: 77.5912,
  /** The restaurant's Google Maps place link ("Open in Google Maps", reviews) */
  mapsPlaceUrl: "https://maps.app.goo.gl/K4YEQeqMLiqMo1xN6",
  /** "Get directions" starts Google Maps navigation to the pin */
  mapsUrl: "https://www.google.com/maps/dir/?api=1&destination=12.8846,77.5912",
  /** Google listing (for "Read all reviews on Google") */
  googleListingUrl: "https://maps.app.goo.gl/K4YEQeqMLiqMo1xN6",
  hours: [
    { label: "Dine-in", time: "12 Noon to 11 PM" },
    { label: "Delivery", time: "11:30 AM to 12:45 AM" },
  ],
  extras: ["Garden seating", "Vegan & Jain options", "Parking available"],
};

/** Leave a link as "" to hide it. */
export const SOCIAL = {
  instagram: "https://www.instagram.com/_thesoyachaapco/",
  facebook: "https://www.facebook.com/theSoyaChaapCo/",
  youtube: "",
  // No Zomato/Swiggy links on our own site: direct ordering is cheaper for the customer.
  // Ratings from those apps still show in Reviews.
  zomato: "",
  swiggy: "",
};
export const ZOMATO_URL = "https://www.zomato.com/bangalore/the-soya-chaap-co-bannerghatta-road-bangalore";

/** FSSAI licence number, digits only. Shown in the footer once filled in ("" hides the line). */
export const FSSAI_LICENSE = "11222334002084"; // State licence, valid to 27 Oct 2028 (Tejas 15 Dec)
export const SWIGGY_URL = "https://www.swiggy.com/menu/465982";

// ─────────────────────────────────────────────────────────────
//  Reviews: paste REAL reviews only (copy from Google / Zomato).
//  The section shows these cards plus a button to the Google reviews page.
// ─────────────────────────────────────────────────────────────

/** Rating sticker next to the headline. 5000+ = Google + Zomato + Swiggy ratings combined. */
export const HERO_RATING = { rating: "4.3", count: "5,000+ ratings" };

/** Public ratings (checked Dec 2026). Update now and then. */
export const RATINGS = [
  { platform: "Google", rating: "4.3", count: "500+ reviews" },
  { platform: "Zomato", rating: "4.3", count: "3,700+ ratings" },
  { platform: "Swiggy", rating: "4.1", count: "1,600+ ratings" },
];
/** Link to the Google reviews page (Maps → Reviews → Share) */
export const GOOGLE_REVIEWS_URL = CONTACT.googleListingUrl;

export type Review = { name: string; text: string; source: string; stars?: number; dish?: string };

/** Real guest reviews, short excerpts. Source noted on each card. */
export const REVIEWS: Review[] = [
  {
    name: "Swathi Patel",
    text: "A fantastic pure veg spot in South Bangalore, this place is an absolute winner.",
    source: "Zomato",
    stars: 5,
  },
  {
    name: "Roshan Joshi",
    text: "The chaap was definitely one of my favourites.",
    source: "Zomato",
    stars: 5,
    dish: "Tandoori Soya Chaap · Afghani Chaap",
  },
  {
    name: "Karthick Chandrasekar",
    text: "The owners personally called and asked for my preferences. Shows that they care.",
    source: "Google",
    stars: 5,
    dish: "Vegan Chaap",
  },
];

// ─────────────────────────────────────────────────────────────
//  MUST TRY. Photos: put each dish photo in /public/images/dishes/
//  and set `image` to its path, e.g. "/images/dishes/afghani.webp".
//  Cards without a photo show a styled placeholder.
// ─────────────────────────────────────────────────────────────

export type Dish = { name: string; line: string; tag?: string; image?: string };

export const MUST_TRY: Dish[] = [
  { name: "Tandoori Soya Chaap Tikka", tag: "Our #1", line: "Smoky, charred, straight off the tandoor. The dish that started it all.", image: "/images/skewer-fire.webp" },
  { name: "Afghani Soya Chaap Tikka", tag: "Best", line: "Creamy and gentle. The best first chaap if you've never had one." },
  { name: "Malai Chaap Tikka", line: "Rich, buttery, melt-in-the-mouth." },
  { name: "Chaap Duo Platter", tag: "Can't decide?", line: "Pick any two chaaps on one plate." },
  { name: "Soya Chaap Chilli", line: "Desi-Chinese, chaap style. Spicy, saucy, addictive." },
  { name: "Kadai Chaap Gravy", line: "Chaap in a proper North Indian kadai gravy. Made for roti." },
  { name: "Chaap Rice Bowl", line: "Chaap, rice and gravy in one box. Lunch, sorted." },
  { name: "Afghani Chaap Roll", line: "Shawarma-style, in a 14-inch rumali. One hand, no mess." },
  { name: "Dahi Ke Kebab & Dahi Ke Sholey", line: "Soft, crisp, surprising. Our most talked-about starters." },
];

export const PERFECT_WITH: { name: string; line: string }[] = [
  { name: "Jumbo Rumali Roti", line: "Wrap your chaap, Delhi style." },
  { name: "Matka Lassi", line: "Cools the heat." },
  { name: "Soda Shikanji", line: "Tangy fizz that cuts the char." },
  { name: "Butter Garlic Naan", line: "For mopping up every bit of gravy." },
  { name: "Make It A Meal ₹139", line: "Jumbo Rumali + Soda Shikanji + Gulab Jamun." },
];

// ─────────────────────────────────────────────────────────────
//  DINE-IN page (/dine-in), where Google Ads for tables send people.
//  Offer line editable WITHOUT a code change:
//  Railway → website service → Variables → NEXT_PUBLIC_DINEIN_OFFER ("off" hides it).
//  Keep the code word (GULAB4, Tejas 18 Dec) in it: staff enter it in Petpooja so we can count tables per ad.
// ─────────────────────────────────────────────────────────────
const DEFAULT_DINEIN_OFFER = "Groups of 4+: say GULAB4 at billing for 4 free Gulab Jamuns, one each (bills of ₹1,200+)";
const rawDineinOffer = (process.env.NEXT_PUBLIC_DINEIN_OFFER ?? DEFAULT_DINEIN_OFFER).trim();
export const DINEIN_OFFER = ["off", "hide", "none", ""].includes(rawDineinOffer.toLowerCase()) ? "" : rawDineinOffer;

/** Reasons to come in, shown on /dine-in. Only true things. */
export const DINEIN_REASONS = [
  { title: "Charcoal tandoor", line: "Chaap charred to order, straight off the coals." },
  { title: "100% pure veg", line: "Vegan and Jain options. Up to 50 g protein a plate." },
  { title: "Garden seating", line: "Good for families, friends and team dinners." },
  { title: "Groups welcome", line: "Platters made for sharing. Call ahead for 8 or more." },
];

// ─────────────────────────────────────────────────────────────
//  CHALI METER pop-up (Santa mascot on the landing screen).
//  Text from the Chali Meter A6 flyer. Live "tonight" price comes from the
//  ordering backend when it's switched on (same feed as ChaliMeter.tsx).
// ─────────────────────────────────────────────────────────────
export const CHALI = {
  title: "Santa's Chaap Forecast",
  tagline: "The colder Bengaluru gets, the less you pay.",
  forecast: [
    { temp: "14°C", price: "₹140", icon: "snow" },
    { temp: "16°C", price: "₹160", icon: "rain" },
    { temp: "18°C", price: "₹180", icon: "cloud-sun" },
    { temp: "20°C+", price: "₹200", icon: "sun" },
  ] as const,
  formula: "Bengaluru temperature (°C) × ₹10 = Your price",
  dish: "Soya Chaap Tikka",
  pieces: "15 pieces",
  options: ["Tandoori", "Afghani", "Malai", "Achari"],
  rule: "One plate per phone number at the Chali Meter price.",
  firstOrder: { kicker: "First time here?", big: "30% off", small: "your first online order" },
  /**
   * Thermometer in the pop-up: today's minimum temperature at the outlet, fetched when the site opens.
   * Uses the Chali Meter feed's number when it has one (so it always matches the price), otherwise Open-Meteo.
   * NOTE: Open-Meteo's free API is for non-commercial use. For a business site, take their paid plan
   * (then add &apikey=... to weatherUrl) or have the ordering backend supply the number.
   */
  weatherUrl:
    "https://api.open-meteo.com/v1/forecast?latitude=12.8846&longitude=77.5912&daily=temperature_2m_min&timezone=Asia%2FKolkata&forecast_days=1",
  thermoLabel: "Current min temp",
  thermoPlace: "Arekere, Bengaluru",
  footer: ["Arekere, Bannerghatta Road · 11:30 AM to 12:45 AM", "Delivery from ₹40 · Prices exclude 5% GST"],
};
