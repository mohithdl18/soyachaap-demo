import type { Metadata } from "next";
import LegalPage, { Section } from "../components/LegalPage";
import { BRAND, CONTACT, ORDER_URL } from "../config";

export const metadata: Metadata = {
  title: `Privacy Policy | ${BRAND.name}`,
  description: `How ${BRAND.name} handles your personal information.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="14 December 2026">
      <p>
        This policy explains what personal information {BRAND.name} (&quot;we&quot;, &quot;us&quot;) collects when you use this
        website or order from us, and how we use it. We follow India&apos;s Digital Personal Data Protection Act, 2023.
      </p>

      <Section title="What we collect">
        <p>This website itself does not ask you to create an account or fill in any form. We collect information only when you choose to contact or order from us:</p>
        <ul>
          <li><strong>When you order on WhatsApp or call us:</strong> your name, phone number, delivery address, order details and any messages or voice notes you send.</li>
          <li><strong>When you order online:</strong> the details you enter on our ordering site ({ORDER_URL.replace("https://", "")}), such as name, phone, address and order. Payments are handled by the payment provider on that site; we do not see or store your card or UPI details.</li>
          <li><strong>When you browse:</strong> our hosting provider automatically records basic technical data (IP address, browser type, pages visited) to keep the site secure and working.</li>
        </ul>
      </Section>

      <Section title="How we use it">
        <ul>
          <li>To prepare and deliver your order, and to contact you about it.</li>
          <li>To respond to your questions, feedback or complaints.</li>
          <li>To tell you about offers, only if you have agreed to receive them. You can opt out at any time by replying &quot;STOP&quot; on WhatsApp.</li>
          <li>To keep records we are required to keep by law (for example, tax and food safety records).</li>
        </ul>
        <p>We do not sell your personal information.</p>
      </Section>

      <Section title="Who we share it with">
        <ul>
          <li>Delivery partners, only the details needed to deliver your order.</li>
          <li>Service providers that help us run our business (ordering platform, payment provider, WhatsApp, website hosting), who process data on our behalf.</li>
          <li>Government authorities, when required by law.</li>
        </ul>
        <p>
          If you order through Zomato or Swiggy, their own privacy policies apply to the information you give them.
        </p>
      </Section>

      <Section title="Third-party services on this site">
        <p>
          This site shows an embedded Google Map and links to WhatsApp, Instagram, Facebook, Zomato and Swiggy. When you use
          these, the provider may collect data under its own privacy policy. The embedded map may set cookies from Google.
        </p>
      </Section>

      <Section title="How long we keep it">
        <p>
          We keep order and contact details only as long as needed to serve you and to meet legal requirements, then delete
          them.
        </p>
      </Section>

      <Section title="Your rights">
        <p>
          You can ask us to see, correct or delete the personal information we hold about you, or withdraw consent for
          marketing messages. Contact us using the details below and we will respond within a reasonable time.
        </p>
      </Section>

      <Section title="Contact us">
        <p>
          {BRAND.name}, {CONTACT.address.join(", ")}.<br />
          Phone: <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>
          {CONTACT.email && (
            <>
              <br />
              Email: <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </>
          )}
        </p>
      </Section>

      <Section title="Changes to this policy">
        <p>We may update this policy from time to time. The latest version will always be on this page.</p>
      </Section>
    </LegalPage>
  );
}
