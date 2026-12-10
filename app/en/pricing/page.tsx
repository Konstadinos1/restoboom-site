import Link from "next/link";
import Faq, { type FaqItem } from "@/components/Faq";
import PricingTable from "@/components/PricingTable";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  locale: "en",
  path: "/en/pricing/",
  title: "Pricing",
  description:
    "Three plans for Québec restaurants: Solo $149, Multi $449, Franchise $1,299 a month, in CAD. GST and QST extra.",
});

const FAQ_ITEMS: FaqItem[] = [
  {
    q: "What are setup fees?",
    a: "Connecting your channels, importing your guests and configuring your scenarios, done with you. One-time.",
  },
  {
    q: "What's a \"location\"?",
    a: "A premises with its own number and inbox. One resto, one location.",
  },
  {
    q: "How many texts are included?",
    a: "SMS is included by tier, overage billed per segment. We look at your real volume together before you pick.",
  },
  {
    q: "Can I stop anytime?",
    a: (
      <>
        Billing is monthly with no minimum term: stop whenever you want, effective at the end of the current month.
        Details are in the{" "}
        <Link href="/en/terms/" className="link">
          Terms
        </Link>
        .
      </>
    ),
  },
];

export default function EnPricingPage() {
  return (
    <>
      <section className="wrap pb-20 pt-8 md:pb-24 md:pt-14" aria-labelledby="pricing-h1">
        <h1 id="pricing-h1" className="display-xl max-w-[11em]">
          Three plans. In Canadian dollars.
        </h1>
        <p className="lede mt-7 max-w-[34em]">
          The plan follows your locations, not your feature list. Every function (front desk, reviews,
          follow-ups, regulars) is included everywhere.
        </p>
        <div className="mt-14">
          <PricingTable locale="en" variant="full" headingLevel="h2" />
        </div>
      </section>
      <section className="wrap grid gap-x-16 gap-y-8 pb-20 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:pb-24" aria-labelledby="pricing-faq-h2">
        <h2 id="pricing-faq-h2" className="display-lg">
          Pricing questions.
        </h2>
        <Faq items={FAQ_ITEMS} />
      </section>
      <section className="bg-ketchup text-white" aria-labelledby="pricing-human-h2">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-16 gap-y-8 py-16 md:py-20">
          <h2 id="pricing-human-h2" className="display-lg">
            Not sure? Talk to a human.
          </h2>
          <Link href="/en/diagnostic/" className="btn btn-white btn-lg" data-track="cta_click" data-track-label="pricing_bottom">
            Free diagnostic
          </Link>
        </div>
      </section>
    </>
  );
}
