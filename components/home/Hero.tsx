import Link from "next/link";
import { HERO_SLOGAN_OPTIONS, HOME } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { NOINDEX } from "@/lib/site";
import HeroPhone from "./HeroPhone";
import PreviewSlogan from "./PreviewSlogan";
import { CheckIcon, KeepHyphensTogether, ROUTES, SERVICES_ANCHOR } from "./shared";

/** One outcome up top (more orders), with the three services right below as the ways to get there. */
export default function Hero({ locale }: { locale: Locale }) {
  const t = HOME[locale].hero;
  return (
    <section aria-labelledby="hero-h1" className="wrap grid items-center gap-x-14 gap-y-14 pb-20 pt-8 md:grid-cols-[minmax(0,1fr)_auto] md:pb-24 md:pt-14">
      <div className="min-w-0">
        <h1 id="hero-h1" className="display-xl max-w-[12em]">
          {NOINDEX ? <PreviewSlogan fallback={t.h1} options={HERO_SLOGAN_OPTIONS[locale]} /> : <KeepHyphensTogether text={t.h1} />}
        </h1>
        <p className="lede mt-7 max-w-[32em]">{t.sub}</p>
        <div className="mt-9 flex flex-wrap items-center gap-3.5">
          <Link href={ROUTES[locale].diagnostic} className="btn btn-primary btn-lg" data-track="cta_click" data-track-label="hero_primary">
            {t.ctaPrimary}
          </Link>
          <Link href={`#${SERVICES_ANCHOR}`} className="btn btn-outline btn-lg" data-track="cta_click" data-track-label="hero_secondary">
            {t.ctaSecondary}
          </Link>
        </div>
        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 text-[0.9375rem] font-semibold text-ink-soft">
          {t.proof.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <CheckIcon />
              {item}
            </li>
          ))}
        </ul>
      </div>
      <HeroPhone phone={t.phone} />
    </section>
  );
}
