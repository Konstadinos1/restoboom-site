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
    body: "These terms govern the use of the restoboom.com website and the RestoBoom service: marketing strategy, on-site filming and short-form video editing for Québec fast-food restaurants.",
  },
  {
    h: "2. The service",
    body: "Depending on the plan you choose, RestoBoom prepares a strategy brief, films on site and delivers captioned vertical clips, with a release plan or a report. Deliverables, the number of revisions, footage rights and turnaround are written into your agreement before the first shoot. No clip goes out without your approval. Posting, community management and paid ads are not included unless agreed separately.",
  },
  {
    h: "3. Pricing and billing",
    body: "Prices in Canadian dollars, GST and QST extra. Monthly plans are billed each month; the Launch package is billed once. Outside Laval and Greater Montréal, travel is extra. Payment terms are set out in your agreement. Your ad budget, if any, stays separate from our fee.",
  },
  {
    h: "4. Term and cancellation",
    body: `The term and cancellation conditions of a monthly plan are written into your agreement before the first shoot. To cancel, write to ${CONTACT_EMAIL}. A shoot already done or clips already delivered remain payable.`,
  },
  {
    h: "5. Filming and people on camera",
    body: "Before each shoot, we confirm with you in writing who appears on camera, the music and how the footage will be used. You are responsible for informing your staff and customers who are present, and for getting the agreement of the people you want on camera. We don't film anyone who declines.",
  },
  {
    h: "6. Your content and rights",
    body: "You confirm you have the right to use the trademarks, logos, menus and other content you give us. Usage rights for delivered clips and raw footage are set out in your agreement.",
  },
  {
    h: "7. Acceptable use",
    body: "No illegal or misleading content, and nothing that infringes other people's rights. We may decline to film or deliver content that breaks this rule.",
  },
  {
    h: "8. Liability",
    body: "The service is provided with care, with no guarantee of business results (views, orders, revenue). Nothing here limits what cannot be limited by law.",
  },
  {
    h: "9. Governing law",
    body: "These terms are governed by the laws of Québec and Canada. Any dispute falls under the courts of the judicial district of Laval.",
  },
  {
    h: "10. Contact",
    body: `RestoBoom, a sole proprietorship of Konstadinos Aivaliotis, Laval, Québec, Canada — ${CONTACT_EMAIL}. Last updated: 11/12/2026.`,
  },
];

export default function EnTermsPage() {
  return <LegalDocument title="Terms of use." titleId="terms-h1" draftNote="Plain-language version, pending legal review." sections={SECTIONS} />;
}
