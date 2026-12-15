import Link from "next/link";
import MockCall from "@/components/services/MockCall";
import { DEMO_ANCHOR } from "@/components/services/DemoCall";
import { HOME } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { ROUTES } from "./shared";

/** Why believe us: the founder's years on a fast-food floor, then the Appels IA demo call instead of testimonials. */
export function Proof({ locale }: { locale: Locale }) {
  const t = HOME[locale].proof;
  return (
    <section aria-labelledby="proof-h2" className="bg-ketchup text-white">
      <div className="wrap grid gap-x-16 gap-y-12 py-20 md:py-24 lg:grid-cols-2 lg:items-center">
        <div className="min-w-0">
          <h2 id="proof-h2" className="display-lg max-w-[13em]">{t.h}</h2>
          <p className="display-time mt-10">{t.years}</p>
          <p className="mt-3 text-[1.25rem] font-semibold">{t.yearsLabel}</p>
          <p className="mt-6 max-w-[34em] text-[1.125rem] leading-relaxed">{t.p}</p>
          <p className="mt-6 text-lg font-semibold">{t.honest}</p>
        </div>
        <div className="min-w-0 rounded-[28px] bg-white p-6 text-ink md:p-8" data-testid="home-demo">
          <h3 className="display-md">{t.demo.h}</h3>
          <p className="copy mt-2.5">{t.demo.p}</p>
          <MockCall locale={locale} />
          <p className="mt-6">
            <Link href={`${ROUTES[locale].aiCalls}#${DEMO_ANCHOR}`} className="link font-semibold" data-track="cta_click" data-track-label="home_demo_more">
              {t.demo.link}
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

/** The pale band: whatever the service, the owner approves before anything goes out. */
export function Trust({ locale }: { locale: Locale }) {
  const t = HOME[locale].trust;
  return (
    <section id="conformite" aria-labelledby="trust-h2" className="bg-surface">
      <div className="wrap py-20 md:py-24">
        <h2 id="trust-h2" className="display-lg max-w-[15em]">{t.h}</h2>
        <p className="mt-6 max-w-[38em] text-lg leading-relaxed text-ink-soft">{t.p}</p>
        <dl className="mt-12 grid gap-8 md:grid-cols-3">
          {t.items.map((row) => (
            <div key={row.t} className="border-t-[6px] border-ketchup pt-5">
              <dt className="display-md">{row.t}</dt>
              <dd className="mt-2 text-ink-soft">{row.d}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
