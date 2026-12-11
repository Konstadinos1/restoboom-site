import Link from "next/link";
import Faq, { type FaqItem } from "@/components/Faq";
import PricingTable from "@/components/PricingTable";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  locale: "en",
  path: "/en/pricing/",
  title: "Packages",
  description:
    "Two packages for pizzerias, casse-croûtes and drive-throughs: Strategy + Shoot, or Monthly Strategy + Content. Quoted in Canadian dollars.",
});

const FAQ_ITEMS: FaqItem[] = [
  { q: "Why no listed price?", a: "Every restaurant is different: travel, filming hours, number of clips, revisions. We estimate the work, then send you a written quote." },
  { q: "One time or monthly: which one?", a: "One time, to launch a dish, an offer or a season. Monthly, to post regularly and adjust shoot to shoot with the review." },
  { q: "Are posting and ads included?", a: "No. You get the edited clips and a release plan. Posting, community management and paid ads are discussed separately, and the ad budget stays separate from our fee." },
  { q: "Can I stop anytime?", a: "The monthly package's term and cancellation are written into your agreement before the first shoot." },
];

export default function EnPricingPage() {
  return (
    <>
      <section className="wrap pb-20 pt-8 md:pb-24 md:pt-14" aria-labelledby="pricing-h1">
        <h1 id="pricing-h1" className="display-xl max-w-[11em]">
          Two packages, quoted for you.
        </h1>
        <p className="lede mt-7 max-w-[34em]">
          Once to launch a campaign, or monthly to keep the rhythm. Either way, we plan, film at your shop and edit.
        </p>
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
