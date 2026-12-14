import Link from "next/link";
import { homeAnchor, type Locale } from "@/lib/i18n";
import { CONTACT_EMAIL } from "@/lib/site";
import { ConsentReopenButton } from "./ConsentBanner";

const L = {
  fr: {
    madeIn: ", fait au Québec.",
    links: [
      { href: homeAnchor("fr", "plateforme"), label: "Vidéo" },
      { href: "/tarifs/", label: "Forfaits" },
      { href: "/appels-ia/", label: "Appels IA" },
      { href: "/sur-mesure/", label: "Sur mesure" },
      { href: "/diagnostic/", label: "Parlons de votre resto" },
      { href: "/confidentialite/", label: "Confidentialité" },
      { href: "/conditions/", label: "Conditions" },
    ],
    navLabel: "Liens de pied de page",
    hosted: "Basé à Laval. Facturé en CAD.",
    rights: "Tous droits réservés.",
  },
  en: {
    madeIn: ", made in Québec.",
    links: [
      { href: homeAnchor("en", "plateforme"), label: "Video" },
      { href: "/en/pricing/", label: "Packages" },
      { href: "/en/ai-calls/", label: "AI calls" },
      { href: "/en/custom/", label: "Custom" },
      { href: "/en/diagnostic/", label: "Let's talk about your restaurant" },
      { href: "/en/privacy/", label: "Privacy" },
      { href: "/en/terms/", label: "Terms" },
    ],
    navLabel: "Footer links",
    hosted: "Based in Laval. Priced in CAD.",
    rights: "All rights reserved.",
  },
} as const;

export default function SiteFooter({ locale }: { locale: Locale }) {
  const t = L[locale];
  return (
    <footer className="border-t border-line bg-white text-[0.9375rem] text-ink-soft">
      <div className="wrap flex flex-wrap items-start justify-between gap-x-10 gap-y-6 py-10">
        <div>
          <p>
            <span className="font-display font-extrabold text-ink">RestoBoom</span>
            {t.madeIn}
          </p>
          <p className="mt-1">{t.hosted}</p>
        </div>
        <nav aria-label={t.navLabel}>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {t.links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="link">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className="link">
                {CONTACT_EMAIL}
              </a>
            </li>
            <li>
              <ConsentReopenButton locale={locale} />
            </li>
          </ul>
        </nav>
      </div>
      <div className="wrap pb-10">
        <p className="fine">
          © {new Date().getFullYear()} RestoBoom. {t.rights}
        </p>
      </div>
    </footer>
  );
}
