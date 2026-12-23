import { BRAND, CONTACT, HERO_RATING, ORDER_URL, SITE_URL, SOCIAL } from "../config";

/** schema.org Restaurant data for Google (rich results, Maps, AI answers). */
export default function RestaurantSchema() {
  const ratingCount = HERO_RATING.count.replace(/[^\d]/g, ""); // "5,000+ ratings" → "5000"
  const data = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${SITE_URL}/#restaurant`,
    name: BRAND.name,
    url: SITE_URL,
    image: [`${SITE_URL}/opengraph-image.jpg`, `${SITE_URL}/images/skewer-fire.webp`],
    logo: `${SITE_URL}/images/logo-white.png`,
    description:
      "Pure vegetarian North Indian restaurant specialising in tandoor-charred soya chaap, with vegan and Jain options and garden seating.",
    telephone: "+91-82965-09493",
    priceRange: "₹400 for two",
    servesCuisine: ["North Indian", "Vegetarian", "Soya Chaap"],
    address: {
      "@type": "PostalAddress",
      streetAddress: "No. 1, Raghavendra Layout, Kothanur Main Road, Arekere, Opp. Aaradhana School, Bannerghatta Road",
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      postalCode: "560076",
      addressCountry: "IN",
    },
    geo: { "@type": "GeoCoordinates", latitude: CONTACT.lat, longitude: CONTACT.lng },
    hasMap: CONTACT.mapsPlaceUrl,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "12:00",
        closes: "23:00",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: HERO_RATING.rating,
      bestRating: "5",
      ratingCount,
    },
    potentialAction: {
      "@type": "OrderAction",
      target: { "@type": "EntryPoint", urlTemplate: ORDER_URL, actionPlatform: ["http://schema.org/DesktopWebPlatform", "http://schema.org/MobileWebPlatform"] },
      deliveryMethod: "http://purl.org/goodrelations/v1#DeliveryModeOwnFleet",
    },
    sameAs: Object.values(SOCIAL).filter(Boolean),
  };

  return (
    <script
      type="application/ld+json"
      // escape "<" so the JSON can never close the script tag early
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
