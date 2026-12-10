import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { formatCad, PRICE_TIERS } from "@/lib/content";
import { CheckIcon } from "./home/shared";

const INCLUDED = {
  fr: [
    "Réception 5 canaux, une boîte par adresse",
    "Texto après appel manqué en 15 s",
    "Réception automatisée jour et nuit, qui se présente comme automatisée",
    "Demande d'avis après commande, sans filtrage",
    "Réponses suggérées, vous approuvez",
    "Relances avec heures de paix 21 h – 9 h",
    "Fiches clients alimentées par la caisse, importation CSV",
    "Données au Canada, droits Loi 25 intégrés",
  ],
  en: [
    "5-channel inbox, one per location",
    "Missed-call text in 15 s",
    "Automated front desk day and night, disclosed as automated",
    "Review request after every order, no gating",
    "Suggested replies, you approve",
    "Follow-ups with 9 pm – 9 am quiet hours",
    "Guest profiles fed by POS, CSV import",
    "Data in Canada, Law 25 rights built in",
  ],
} as const;

const T = {
  fr: {
    perMonth: "/mois",
    setup: "Installation",
    includedTitle: "Inclus dans les trois tarifs",
    cta: "Commencer par le diagnostic",
    ctaHref: "/diagnostic/",
    fine: "Facturé chaque mois en CAD. TPS et TVQ en sus. Frais d'installation ponctuels. Textos inclus par palier ; surplus facturés au segment.",
  },
  en: {
    perMonth: "/mo",
    setup: "Setup",
    includedTitle: "Included in all plans",
    cta: "Start with the diagnostic",
    ctaHref: "/en/diagnostic/",
    fine: "Billed monthly in CAD. GST and QST extra. One-time setup fees. SMS included by tier; overage billed per segment.",
  },
} as const;

type Tier = (typeof PRICE_TIERS)[number];
type HeadingTag = "h2" | "h3";

/** Multi is the plan for groups: the one red card, so the eye lands there first. */
function TierCard({ tier, locale, Heading, withCta }: { tier: Tier; locale: Locale; Heading: HeadingTag; withCta: boolean }) {
  const t = T[locale];
  const featured = tier.id === "multi";
  const sub = featured ? "text-white" : "text-ink-soft";
  return (
    <div className={`flex flex-col rounded-[28px] border-2 p-8 ${featured ? "border-ketchup bg-ketchup text-white" : "border-ink"}`} data-tier={tier.id}>
      <Heading className="display-md text-[1.75rem]">{tier.name}</Heading>
      <p className={`mt-1 ${sub}`}>{tier.scope[locale]}</p>
      <p className="display-price mt-6">
        {formatCad(tier.monthlyCad, locale)}
        <span className="font-sans text-xl font-semibold tracking-normal">{t.perMonth}</span>
      </p>
      <p className={`mt-2.5 text-[0.9375rem] ${sub}`}>
        {t.setup} {formatCad(tier.setupCad, locale)}
      </p>
      {withCta && <div className="min-h-8 flex-1" aria-hidden="true" />}
      {withCta && (
        <Link href={t.ctaHref} className={`btn mt-auto w-full px-4 ${featured ? "btn-white" : "btn-outline"}`} data-track="cta_click" data-track-label={`pricing_${tier.id}`}>
          {t.cta}
        </Link>
      )}
    </div>
  );
}

function IncludedList({ locale, Heading }: { locale: Locale; Heading: HeadingTag }) {
  return (
    <div className="mt-10 rounded-[28px] bg-surface p-8 md:p-10">
      <Heading className="display-md">{T[locale].includedTitle}</Heading>
      <ul className="mt-6 grid gap-x-10 gap-y-3 sm:grid-cols-2">
        {INCLUDED[locale].map((item) => (
          <li key={item} className="flex gap-3">
            <CheckIcon className="mt-1 text-ketchup" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** headingLevel keeps the outline sequential: h2 under a page h1, h3 under a section h2. */
export default function PricingTable({ locale, variant, headingLevel = "h3" }: { locale: Locale; variant: "compact" | "full"; headingLevel?: HeadingTag }) {
  const full = variant === "full";
  return (
    <div>
      <div className="grid gap-6 md:grid-cols-3">
        {PRICE_TIERS.map((tier) => (
          <TierCard key={tier.id} tier={tier} locale={locale} Heading={headingLevel} withCta={full} />
        ))}
      </div>
      {full && <IncludedList locale={locale} Heading={headingLevel} />}
      <p className="fine mt-7">{T[locale].fine}</p>
    </div>
  );
}
