# The Soya Chaap Co. website: notes for changes

This is the current live version of www.thesoyachaapco.in (23 Dec 2026). It has changed a lot since your first version, so please start from this copy.

## Setup
- `npm install`, then `npm run dev` (Next.js 16, React 19, Tailwind 4).
- Deploy previews on your own Vercel. Don't add any environment variables. Without them, analytics stay off, which keeps test visits out of our numbers.

## Change freely
- Design, layout, fonts, colours, animations, copy and photos (`app/components/`, `app/globals.css`, `public/images/`).
- Most text, hours, reviews and dish lines live in `app/config.ts`.

## Please keep working (we check these before going live)
- **Order Online buttons and dish photo links.** Dish links add that dish to the cart on our order page (`app/lib/dishes.ts`, `dishHref`). In a preview without variables they go to the old storefront. That's expected, so please don't change them.
- **Order on WhatsApp** links (number 91 84310 00378) and the **Book a table** button on /dine-in.
- **Chali Meter** (`ChaliMeter.tsx`) and the live dish photos, which come from our ordering system.
- **Analytics hooks**: `Analytics.tsx` and `lib/track.ts`. Leave the click tracking in place.
- The offer lines, FSSAI number, hours, `RestaurantSchema.tsx`, `robots.ts` and `sitemap.ts`.
- No Zomato or Swiggy links. Their ratings in Reviews are fine.

## Sending changes back
Share the preview link, plus the changed files (or a zip or GitHub link). We review them and put them live.
