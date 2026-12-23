# The Soya Chaap Co. - Order-first landing page

An order-first homepage for laptop and mobile. The first screen (hero) stays pinned while About, Gallery, Reviews and the footer slide up over it. Every part of the page pushes visitors to the ordering site.
Next.js 16 · React 19 · Tailwind CSS v4 · TypeScript.

## 1. Settings: app/config.ts
Everything the restaurant may want to change lives in this one file:
- `SITE_URL`: the live domain (used for SEO, sitemap and share previews)
- `ORDER_URL`: red "ORDER ONLINE" buttons. Switch to `https://order.thesoyachaapco.in` once that is live
- `WHATSAPP_URL`: green "ORDER ON WHATSAPP" buttons (orders line +91 84310 00378)
- `CONTACT`: call number (+91 82965 09493, calls only), address, map pin, hours
- `FSSAI_LICENSE`: fill in the number to show it in the footer
- `MUST_TRY`, `PERFECT_WITH`: dishes, tags and one-liners
- `REVIEWS`, `RATINGS`, `HERO_RATING`: reviews and rating numbers

### Offer line (no code change needed)
The hero offer ("30% off your first order on WhatsApp") is controlled from Railway:
1. Railway → project → **website** service → Variables → add `NEXT_PUBLIC_HERO_OFFER`
2. Value: any text to show that offer instead, or `off` to hide the line
3. Press **Deploy** on the banner Railway shows (rebuild takes about 2 minutes)
Delete the variable to go back to the default offer.

### Share preview (WhatsApp, Facebook, Instagram DMs)
The preview image is `app/opengraph-image.jpg` (1200x630 JPG, ~100 KB). To change it, replace that file
(and `app/twitter-image.jpg`) with another 1200x630 JPG under 300 KB, and redeploy.
WhatsApp caches previews per link for a while. To test a fresh preview, share the link with something
added to the end, e.g. `https://thesoyachaapco.in/?v=2`. Facebook's Sharing Debugger can force a refresh.

### Adding dish photos
1. Put photos in `public/images/dishes/` (WebP or JPG, about 1200 px wide, landscape 4:3 works best)
2. In `app/config.ts`, set the dish's `image`, e.g. `image: "/images/dishes/afghani-tikka.webp"`
Cards without a photo show a styled placeholder. Gallery photos and captions are in `app/components/Gallery.tsx`.

### Updating an existing copy of this project
Unzip and copy the files **over** your existing project folder. Do not delete the folder first:
your `.git` folder (Git history) is not in the zip and must stay where it is.

## 2. Run locally
Needs Node.js 20.9 or newer (check with `node -v`).

```bash
npm install
npm run dev          # open http://localhost:3000
```

Production check:
```bash
npm run build
npm start
```

## 3. Push to GitHub
```bash
git init
git add .
git commit -m "The Soya Chaap Co. landing page"
git branch -M main
git remote add origin https://github.com/<your-account>/the-soya-chaap-co.git
git push -u origin main
```

## 4. Hosting on Railway (live setup, Dec 2026)
This folder lives in the `website/` folder of the TheDoc43/tscc-ordering repo and runs as its own
Railway service (**website**) in the same Railway project as the ordering backend.

Service settings (Railway → website → Settings):
- Source: repo TheDoc43/tscc-ordering, branch `main`, **Root Directory `/website`**
- **Config file path `/website/railway.json`** (Railway does not look inside the root directory for it;
  without this it picks up the ordering backend's railway.json and the health check fails)
- Build `npm ci && npm run build`, start `npm start` (Next.js listens on Railway's `PORT`), health check `/`
- Watch paths `/website/**`, so ordering-backend commits don't rebuild the website

Variables (all optional, `NEXT_PUBLIC_*` are baked in at build, so saving one rebuilds):
| Variable | What it does |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Live address, e.g. `https://thesoyachaapco.in` (canonical, sitemap, share previews). Unset = the Railway domain |
| `NEXT_PUBLIC_HERO_OFFER` | Offer line text, or `off` |
| `NEXT_PUBLIC_GA4_ID` | Google Analytics 4 measurement id (`G-…`) |
| `NEXT_PUBLIC_META_PIXEL_ID` | Meta Pixel / dataset id |
| `NEXT_PUBLIC_CLARITY_ID` | Microsoft Clarity project id |

Tracked clicks (app/lib/track.ts): GA4 `order_click` (channel online/whatsapp) and `outbound_click`
(call, directions, zomato, swiggy, instagram, facebook); Pixel `Contact` (WhatsApp, call) and
`OrderOnlineClick`; Clarity events with the same names.

Rollback: Railway → website → Deployments → pick the last good one → **Redeploy**. To take the
site down entirely, remove the custom domain or delete the service; the ordering backend is not affected.

## 5. (Old) Deploy on Vercel
1. vercel.com → **Add New → Project** → import the GitHub repo.
2. Leave every setting on default (Vercel detects Next.js automatically). No environment variables needed.
3. **Deploy.** Every later `git push` redeploys automatically.
4. To use the restaurant's domain: Project → **Settings → Domains**.

## What's where
| File | What it does |
|---|---|
| `app/config.ts` | Ordering link, open-in-new-tab switch, location text |
| `app/page.tsx` | Puts the page together (pinned hero, then sections) |
| `app/components/Hero.tsx` | First screen, mobile and laptop versions |
| `app/components/HeroStage.tsx` | Pins the hero and dims it as sections cover it |
| `app/components/About.tsx` | Our story section |
| `app/components/MustTry.tsx` | Must Try dish cards + Perfect With row |
| `app/components/RestaurantSchema.tsx` | Restaurant schema for Google |
| `app/privacy/page.tsx`, `app/terms/page.tsx` | Privacy Policy and Terms pages |
| `app/robots.ts`, `app/sitemap.ts` | /robots.txt and /sitemap.xml |
| `app/opengraph-image.jpg` | 1200x630 share image (WhatsApp, Facebook, X) |
| `app/components/Gallery.tsx` | Photo grid (add photos to the SHOTS list) |
| `app/components/Reviews.tsx` | Review cards + Google reviews button |
| `app/components/Footer.tsx` | Final order prompt, location, hours, contact, socials |
| `app/components/FloatingBar.tsx` | Order bar that appears after the hero (top on laptop, bottom on mobile) |
| `app/components/ui.tsx` | Shared buttons, logo, veg mark, ticker |
| `app/SlideToOrder.tsx` | Mobile "slide to order" control (drag or tap) |
| `app/OrderCursor.tsx` | Laptop: spinning "Order now" badge as the cursor; clicking empty space in the landing section orders |
| `app/globals.css` | Brand colours (`--color-chaap-red: #ce3027`) and animations |
| `app/layout.tsx` | Page title, Google/share description, fonts |
| `app/icon.png` | Browser tab icon |
| `public/images/` | Photos and the white logo |

Fonts (Anton + Inter) are bundled in `app/fonts/`, so nothing loads from Google Fonts.
