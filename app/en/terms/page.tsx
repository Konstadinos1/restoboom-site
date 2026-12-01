import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import LegalDocument, { type LegalSection } from "@/components/LegalDocument";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  locale: "en",
  path: "/en/terms/",
  title: "Terms",
  description:
    "Terms of use for the RestoBoom site and service.",
});

const SECTIONS: LegalSection[] = [
  {
    h: "1. Purpose",
    body: "These terms govern the use of the restoboom.com website and the RestoBoom service: a growth platform for restaurants (front desk, reviews, follow-ups, regulars).",
  },
  {
    h: "2. The service",
    body: "RestoBoom answers guests by SMS, email, Messenger, Instagram and web chat, requests reviews after orders, suggests replies and follow-ups, and maintains guest profiles. Review and follow-up drafts send only after your approval. The automated front desk discloses that it is automated.",
  },
  {
    h: "3. Pricing and billing",
    body: "Monthly billing in Canadian dollars. GST and QST extra. One-time setup fees depending on the plan. SMS included by tier; overage billed per segment.",
  },
  {
    h: "4. Cancellation",
    body: `The subscription is monthly, with no minimum term. You can cancel anytime by writing to ${CONTACT_EMAIL}: cancellation takes effect at the end of the current billing month, and nothing is billed after that. A month already started is not prorated. Setup fees cover work already done and are not refundable. Before the account closes, you can export your data.`,
  },
  {
    h: "5. Consents",
    body: "You are responsible for obtaining the consent required to contact your guests (CASL). The service verifies and logs consent before every send and honours STOP and ARRET immediately.",
  },
  {
    h: "6. Your data",
    body: "Your data and your guests' data remain yours. Hosting in Canada. Access, correction and deletion rights built into the product (Law 25).",
  },
  {
    h: "7. Acceptable use",
    body: "No sending without consent, no illegal content, no circumventing quiet hours or unsubscribes.",
  },
  {
    h: "8. Liability",
    body: "The service is provided with diligence, with no guarantee of business results (orders, reviews, revenue). Nothing here limits what cannot be limited by law.",
  },
  {
    h: "9. Governing law",
    body: "These terms are governed by the laws of Québec and Canada. Any dispute falls under the courts of the judicial district of Laval.",
  },
  {
    h: "10. Contact",
    body: `RestoBoom, a sole proprietorship of Konstadinos Aivaliotis, Laval, Québec, Canada — ${CONTACT_EMAIL}. Last updated: 01/12/2026.`,
  },
];

export default function EnTermsPage() {
  return <LegalDocument kicker="Terms" title="Terms of use." titleId="terms-h1" draftNote="Plain-language version, pending legal review." sections={SECTIONS} />;
}
