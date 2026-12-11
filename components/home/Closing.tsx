import Link from "next/link";
import { HOME } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import Faq from "../Faq";
import PricingTable from "../PricingTable";
import { ROUTES } from "./shared";

export function Pricing({ locale }: { locale: Locale }) {
  const t = HOME[locale].pricing;
  return (
    <section id="tarifs" aria-labelledby="pricing-h2" className="wrap py-20 md:py-24">
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
        <h2 id="pricing-h2" className="display-lg">{t.h}</h2>
        <p className="copy max-w-[22em]">{t.p}</p>
      </div>
      <div className="mt-11">
        <PricingTable locale={locale} variant="compact" />
      </div>
      <p className="mt-6">
        <Link href={ROUTES[locale].pricing} className="link font-semibold">
          {t.link}
        </Link>
      </p>
    </section>
  );
}

export function FaqSection({ locale }: { locale: Locale }) {
  const t = HOME[locale].faq;
  return (
    <section aria-labelledby="faq-h2" className="wrap grid gap-x-16 gap-y-8 pb-20 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:pb-24">
      <h2 id="faq-h2" className="display-lg">{t.h}</h2>
      <Faq items={t.items} />
    </section>
  );
}

/** The closing red band: the last thing on the page is the one thing to do. */
export function Closer({ locale }: { locale: Locale }) {
  const t = HOME[locale].closer;
  return (
    <section aria-labelledby="closer-h2" className="bg-ketchup text-white">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-16 gap-y-8 py-20 md:py-24">
        <div className="min-w-0 flex-[1_1_32rem]">
          <h2 id="closer-h2" className="display-lg max-w-[14em] md:text-[4rem] md:leading-none">{t.h}</h2>
          <p className="mt-5 max-w-[32em] text-[1.1875rem]">{t.p}</p>
        </div>
        <Link href={ROUTES[locale].diagnostic} className="btn btn-white btn-lg" data-track="cta_click" data-track-label="closer_primary">
          {t.cta}
        </Link>
      </div>
    </section>
  );
}
