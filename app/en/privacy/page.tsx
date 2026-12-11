import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import LegalDocument, { type LegalSection } from "@/components/LegalDocument";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  locale: "en",
  path: "/en/privacy/",
  title: "Privacy",
  description:
    "How RestoBoom collects, uses and protects your data. Law 25.",
});

const SECTIONS: LegalSection[] = [
  { h: "1. Who we are", body: "RestoBoom is a sole proprietorship operated by Konstadinos Aivaliotis, in Laval, Québec." },
  {
    h: "2. Data we collect",
    body: "Through the diagnostic form: your name, your email, your restaurant's name, and — if you provide them — your phone, your number of locations and the address of your website or Google profile. We also record where the visit came from (campaign UTM parameters) and which page version you saw. Through the service: guest data you import or connect (guest profiles, conversations, reviews, consents). Minimal technical data (logs) for security and operation.",
  },
  {
    h: "3. Why",
    body: "To answer your requests. To provide, maintain and improve the service. To bill. No data sales. No advertising.",
  },
  {
    h: "4. Where",
    body: "Diagnostic requests are stored in Canada (Supabase, Canada Central region). The website is served by Vercel (United States), which processes technical connection data, such as your IP address, to deliver pages. The providers that run the service (e.g. text messaging, review processing) are listed in our subprocessor document, sent on request.",
  },
  {
    h: "5. How long",
    body: "Diagnostic requests: 24 months, then deleted. Service data: for the life of your subscription, then 30 days so you can export or delete it.",
  },
  {
    h: "6. Your rights (Law 25)",
    body: `Access, correction, deletion, portability: write to ${CONTACT_EMAIL}. We answer within 30 days. These rights are also product features.`,
  },
  {
    h: "7. Texts and CASL",
    body: "No commercial message without consent. STOP or ARRET, and it's instant. Quiet hours: 9 pm to 9 am.",
  },
  {
    h: "8. Cookies",
    body: "This marketing site uses no cookies and no advertising trackers, and sells no data. Only with your consent, cookieless audience measurement counts visits and clicks without identifying you; you can change your mind anytime from the footer. Your browser's local storage keeps your choice and which page version you saw (A/B test). The site assistant (the “Questions?” button) answers automatically, from prepared answers, right in your browser: your messages aren't sent to us and aren't saved. Don't type your contact details there.",
  },
  { h: "9. Changes", body: "Any change will be published here, with its date." },
  {
    h: "10. Contact",
    body: `Person in charge of the protection of personal information: Konstadinos Aivaliotis, RestoBoom, Laval, Québec, Canada — ${CONTACT_EMAIL}. Last updated: 01/12/2026.`,
  },
];

export default function EnPrivacyPage() {
  return <LegalDocument title="Your data stays your data." titleId="privacy-h1" draftNote="Plain-language version, pending legal review." sections={SECTIONS} />;
}
