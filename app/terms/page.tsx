import type { Metadata } from "next";
import LegalPage, { Section } from "../components/LegalPage";
import { BRAND, CONTACT, DELIVERY_LINE, HERO_OFFER } from "../config";

export const metadata: Metadata = {
  title: `Terms | ${BRAND.name}`,
  description: `Terms of use and ordering at ${BRAND.name}.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms" updated="14 December 2026">
      <p>
        These terms apply when you use this website or order from {BRAND.name} (&quot;we&quot;, &quot;us&quot;), whether
        online, on WhatsApp, by phone or at our restaurant in Arekere, Bengaluru. By ordering, you agree to them.
      </p>

      <Section title="Menu, prices and availability">
        <ul>
          <li>Dishes, prices and photos on this site are for guidance and may change without notice. The price confirmed when you place your order is the price you pay.</li>
          <li>Prices are subject to applicable taxes and, where stated, packaging and delivery charges.</li>
          <li>Some dishes may be unavailable at times. We will let you know and offer an alternative or a refund.</li>
          <li>Nutrition figures such as protein per plate are approximate and depend on the dish and portion.</li>
        </ul>
      </Section>

      <Section title="Offers">
        <ul>
          {HERO_OFFER && <li>{HERO_OFFER}: valid once per customer (per phone number), on orders placed through our WhatsApp ordering line.</li>}
          <li>{DELIVERY_LINE}: distance is measured from our Arekere outlet. Orders below the minimum or further away may carry a delivery charge.</li>
          <li>Offers cannot be combined unless we say so, have no cash value, and may be changed or withdrawn at any time.</li>
        </ul>
      </Section>

      <Section title="Orders, delivery and cancellation">
        <ul>
          <li>An order is confirmed only when we confirm it on WhatsApp, by phone or through our ordering site.</li>
          <li>Delivery times are estimates and can be affected by traffic, weather and order volume.</li>
          <li>Because food is made fresh, an order cannot be cancelled once we have started preparing it.</li>
          <li>If something is wrong with your order (missing items, wrong dish, quality issue), contact us within 2 hours of delivery with a photo and we will make it right with a replacement, credit or refund.</li>
        </ul>
      </Section>

      <Section title="Allergies and dietary needs">
        <p>
          We are a 100% vegetarian kitchen. Our food is made with soya, and our kitchen also uses dairy, wheat (gluten) and
          other common allergens, so we cannot guarantee any dish is free from traces of them. Vegan and Jain (no onion, no
          garlic) versions are available on request. If you have an allergy, please tell us before you order.
        </p>
      </Section>

      <Section title="Use of this website">
        <ul>
          <li>The content, logo and photos on this site belong to {BRAND.name} and may not be copied without permission.</li>
          <li>This site links to other services (our ordering site, WhatsApp, Zomato, Swiggy, Google Maps, social media). Their own terms apply when you use them.</li>
          <li>We work to keep the site accurate and available, but we are not liable for errors or for temporary unavailability.</li>
        </ul>
      </Section>

      <Section title="Governing law">
        <p>These terms are governed by the laws of India. Courts in Bengaluru, Karnataka have jurisdiction over any dispute.</p>
      </Section>

      <Section title="Contact us">
        <p>
          {BRAND.name}, {CONTACT.address.join(", ")}.<br />
          Phone: <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>
        </p>
      </Section>
    </LegalPage>
  );
}
