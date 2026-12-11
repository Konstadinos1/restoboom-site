import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { formatCad, frenchNonBreakingSpaces, LAUNCH_PACKAGE, PACKAGES, type Package } from "@/lib/content";
import { CheckIcon } from "./home/shared";

const INCLUDED = {
  fr: [
    "Un brief de stratégie : public, plats vedettes, objectif",
    "Des accroches et une liste de plans avant le tournage",
    "Le tournage sur place, par RestoBoom",
    "Des clips verticaux sous-titrés, en français québécois d'abord",
    "Votre approbation avant toute sortie",
    "Livrables, révisions, droits et délais écrits avant de commencer",
  ],
  en: [
    "A strategy brief: audience, signature items, goal",
    "Hooks and a shot list before the shoot",
    "On-site filming, by RestoBoom",
    "Captioned vertical clips, Québec French first",
    "Your approval before anything goes out",
    "Deliverables, revisions, rights and turnaround in writing before we start",
  ],
} as const;

const T = {
  fr: {
    includedTitle: "Dans tous les forfaits",
    cta: "Parlons de ce forfait",
    ctaHref: "/diagnostic/",
    launch: (price: string) => `Un seul tournage, sans abonnement ? Forfait Lancement : brief, tournage, 4 clips et plan de sortie, ${price} une fois. Plusieurs adresses ou un besoin particulier : sur soumission.`,
    fine: "Prix en dollars canadiens, TPS et TVQ en sus. Tournages à Laval et dans le Grand Montréal ; ailleurs au Québec, déplacements en sus. Temps de tournage, révisions, droits sur les images et délais sont convenus par écrit avant de commencer. Publication, gestion de communauté et publicité payante : non incluses, sauf entente distincte. Votre budget publicitaire reste séparé de nos honoraires.",
  },
  en: {
    includedTitle: "In every plan",
    cta: "Talk about this plan",
    ctaHref: "/en/diagnostic/",
    launch: (price: string) => `Just one shoot, no subscription? The Launch package: brief, shoot, 4 clips and a release plan, ${price} one time. Several locations or a special need: on quote.`,
    fine: "Prices in Canadian dollars, GST and QST extra. Shoots in Laval and Greater Montréal; elsewhere in Québec, travel extra. Filming time, revisions, footage rights and turnaround are agreed in writing before we start. Posting, community management and paid ads: not included unless agreed separately. Your ad budget stays separate from our fee.",
  },
} as const;

type HeadingTag = "h2" | "h3";

/** French copy here doesn't pass through HOME, so it gets the same no-break spaces before : ; ? ! */
const typo = (locale: Locale, text: string) => (locale === "fr" ? frenchNonBreakingSpaces(text) : text);

/** Croissance is the one red card, so the eye lands there first. */
function PackageCard({ pkg, locale, Heading, withCta }: { pkg: Package; locale: Locale; Heading: HeadingTag; withCta: boolean }) {
  const t = T[locale];
  const sub = pkg.featured ? "text-white" : "text-ink-soft";
  return (
    <div className={`flex flex-col rounded-[28px] border-2 p-8 ${pkg.featured ? "border-ketchup bg-ketchup text-white" : "border-ink"}`} data-tier={pkg.id}>
      {/* The description grows so every card's price line sits at the same height, whatever its length. */}
      <div className="flex-1">
        <Heading className="display-md text-[1.75rem]">{pkg.name[locale]}</Heading>
        <p className={`mt-1 ${sub}`}>{pkg.scope[locale]}</p>
      </div>
      <p className="display-price mt-6 text-[clamp(2rem,1.7rem+0.8vw,2.375rem)]">{formatCad(pkg.monthlyCad, locale)}</p>
      <p className={`mt-2.5 text-[0.9375rem] ${sub}`}>{pkg.cadence[locale]}</p>
      {withCta && (
        <Link href={t.ctaHref} className={`btn mt-8 w-full px-4 ${pkg.featured ? "btn-white" : "btn-outline"}`} data-track="cta_click" data-track-label={`pricing_${pkg.id}`}>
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
            {typo(locale, item)}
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
        {PACKAGES.map((pkg) => (
          <PackageCard key={pkg.id} pkg={pkg} locale={locale} Heading={headingLevel} withCta={full} />
        ))}
      </div>
      <p className="mt-7" data-launch>{typo(locale, T[locale].launch(formatCad(LAUNCH_PACKAGE.priceCad, locale)))}</p>
      {full && <IncludedList locale={locale} Heading={headingLevel} />}
      <p className="fine mt-7">{typo(locale, T[locale].fine)}</p>
    </div>
  );
}
