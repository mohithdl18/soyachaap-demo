import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Analytics from "./components/Analytics";
import ChaliMascot from "./components/ChaliMascot";
import { ORDERING_API_URL, SITE_URL } from "./config";
import "./globals.css";

const anton = localFont({ src: "./fonts/Anton-Regular.woff2", weight: "400", variable: "--font-anton", display: "swap" });
const inter = localFont({ src: "./fonts/Inter-Variable.woff2", weight: "100 900", variable: "--font-inter", display: "swap" });

const TITLE = "The Soya Chaap Co. | High-Protein Pure Veg Soya Chaap in Arekere, Bengaluru";
const DESC =
  "Tandoor-charred soya chaap with up to 50 g of protein a plate. 100% pure veg, vegan & Jain options. Order online or on WhatsApp from The Soya Chaap Co., Arekere, Bannerghatta Road, Bengaluru.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/" },
  // share image: app/opengraph-image.jpg (1200x630, ~100 KB JPG) is picked up automatically,
  // with width/height/type/alt tags, as an absolute URL WhatsApp can fetch
  openGraph: {
    type: "website",
    url: "/",
    locale: "en_IN",
    siteName: "The Soya Chaap Co.",
    title: "The Soya Chaap Co. | Order Online",
    description: "Big hunger? Eat protein. Tandoor-charred soya chaap, 100% pure veg. Rated 4.3 on Google & Zomato.",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Soya Chaap Co. | Order Online",
    description: "Big hunger? Eat protein. Tandoor-charred soya chaap, 100% pure veg.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ce3027",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${anton.variable} ${inter.variable}`}>
      <body className="font-sans antialiased">
        {children}
        {/* small sticky Chali Meter Santa on every page (bottom-left) */}
        <ChaliMascot variant="mini" api={ORDERING_API_URL} />
        <Analytics />
      </body>
    </html>
  );
}
