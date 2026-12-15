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
  { h: "1. Who we are", body: "RestoBoom Inc. is a Canadian corporation based in Laval, Québec. This policy explains how we collect, use and protect personal information in connection with our website and services." },
  {
    h: "2. Personal information we collect",
    body: "Through the diagnostic form: your name, your email, your restaurant's name, and — if you provide them — your phone, your number of locations and the address of your website or Google profile. We also record where the visit came from (campaign UTM parameters) and which page version you saw. Through the service: content you send us (menus, logos, photos), images and video filmed at your restaurant, which may show people, our clip-approval exchanges, and post statistics you share with us for the report. Minimal technical data (logs) for security and operation.",
  },
  {
    h: "3. How we use personal information",
    body: "To answer your requests. To plan, film, edit and deliver your clips, and prepare the report. To bill. No data sales. No advertising.",
  },
  {
    h: "4. Hosting and service providers",
    body: "Information submitted through our inquiry form is sent directly to a Supabase database hosted in the Canada Central region. Vercel hosts our site and processes technical connection data, such as your IP address, to deliver and secure its pages. This technical information may be processed outside Québec, including in the United States. The providers that help us deliver the service (e.g. video storage and editing) are listed in our subprocessor document, sent on request.",
  },
  {
    h: "5. Retention",
    body: "Diagnostic requests: 24 months, then deleted. Service data, including raw footage: for the length of our agreement, then as it provides, or until you ask us to delete it.",
  },
  {
    h: "6. Your rights (Law 25)",
    body: `Access, correction, deletion, portability: write to ${CONTACT_EMAIL}. We answer within 30 days.`,
  },
  {
    h: "7. People on camera",
    body: "We don't film anyone who declines. If you appear in footage filmed by RestoBoom and want to access it or ask for it to be removed, write to us at the address below.",
  },
  {
    h: "8. Cookies and website assistant",
    body: "This marketing site uses no cookies and no advertising trackers, and sells no data. On your first visit, a banner at the bottom of the page asks for your consent, with “Accept” and “Decline”. Until you accept, nothing is measured and nothing is kept in your browser except your choice itself. Only with your consent, cookieless audience measurement counts visits and clicks without identifying you, and your browser's local storage keeps which page version you saw (A/B test) and where the visit came from. You can change your mind anytime with “Cookie settings” in the footer; if you decline, that data is erased from your browser. The site assistant (the “Questions?” button) answers automatically, from prepared answers, right in your browser: your messages aren't sent to us and aren't saved. Don't type your contact details there.",
  },
  { h: "9. Changes", body: "Any change will be published here, with its date." },
  {
    h: "10. Contact",
    body: `For questions about your personal information or to exercise your rights, email the Privacy Officer at RestoBoom Inc. at ${CONTACT_EMAIL}. Last updated: 11/12/2026.`,
  },
];

export default function EnPrivacyPage() {
  return <LegalDocument title="Privacy Policy" titleId="privacy-h1" sections={SECTIONS} />;
}
