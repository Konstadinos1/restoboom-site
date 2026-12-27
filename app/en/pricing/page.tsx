import Link from "next/link";
import Faq, { type FaqItem } from "@/components/Faq";
import PricingTable from "@/components/PricingTable";
import ProposalNote from "@/components/ProposalNote";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  locale: "en",
  path: "/en/pricing/",
  title: "Packages",
  description:
    "Three video plans for Québec fast-food restaurants, with a review that separates views, clicks and orders traced to the offer. Plus a one-time Launch package.",
});

const FAQ_ITEMS: FaqItem[] = [
  { q: "What counts as a clip?", a: "A short, captioned vertical video, ready to post. Its target length and message are set in the brief, before the shoot." },
  { q: "What's in the review?", a: "We compare with four similar weeks. The report separates views, clicks and confirmed orders we can trace to the offer's link or code. When the data isn't reliable, we say so, and we recommend repeating, changing or stopping the offer." },
  { q: "One time or monthly: which one?", a: "Launch, one time, for a new dish, an offer or a season. A monthly plan to post regularly and adjust shoot to shoot with the review." },
  { q: "Are posting and ads included?", a: "No. You get the edited clips and a release plan. Posting, community management and paid ads are discussed separately, and the ad budget stays separate from our fee." },
  { q: "Can I stop anytime?", a: "The monthly package's term and cancellation are written into your agreement before the first shoot." },
];

export default function EnPricingPage() {
  return (
    <>
      <section className="wrap pb-20 pt-8 md:pb-24 md:pt-14" aria-labelledby="pricing-h1">
        <h1 id="pricing-h1" className="display-xl max-w-[11em]">
          Three video plans, a review every month.
        </h1>
        <p className="lede mt-7 max-w-[34em]">
          We choose one menu item with you, film it in your restaurant and show customers how to order. At the review, we look at what sold and decide what to try next.
        </p>
        <ProposalNote locale="en" id="videoReview" className="mt-8 max-w-[40em]" />
        <div className="mt-14">
          <PricingTable locale="en" variant="full" headingLevel="h2" />
        </div>
      </section>
      <section className="wrap grid gap-x-16 gap-y-8 pb-20 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:pb-24" aria-labelledby="pricing-faq-h2">
        <h2 id="pricing-faq-h2" className="display-lg">
          Package questions.
        </h2>
        <Faq items={FAQ_ITEMS} />
      </section>
      <section className="bg-ketchup text-white" aria-labelledby="pricing-human-h2">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-16 gap-y-8 py-16 md:py-20">
          <h2 id="pricing-human-h2" className="display-lg">
            Not sure? Talk to a human.
          </h2>
          <Link href="/en/diagnostic/" className="btn btn-white btn-lg" data-track="cta_click" data-track-label="pricing_bottom">
            Let&apos;s talk
          </Link>
        </div>
      </section>
    </>
  );
}
