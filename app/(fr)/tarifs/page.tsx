import Link from "next/link";
import Faq, { type FaqItem } from "@/components/Faq";
import PricingTable from "@/components/PricingTable";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  locale: "fr",
  path: "/tarifs/",
  title: "Tarifs",
  description:
    "Trois tarifs pour restaurants du Québec : Solo 149 $, Multi 449 $, Franchise 1 299 $ par mois, en CAD. TPS et TVQ en sus.",
});

const FAQ_ITEMS: FaqItem[] = [
  {
    q: "Les frais d'installation, c'est quoi ?",
    a: "Le branchement de vos canaux, l'importation de vos clients et la configuration de vos scénarios, faits avec vous. Ponctuels.",
  },
  {
    q: "Qu'est-ce qu'une « adresse » ?",
    a: "Un établissement avec son numéro et sa boîte. Un resto, une adresse.",
  },
  {
    q: "Combien de textos sont inclus ?",
    a: "Les textos sont inclus par palier, les surplus facturés au segment. On regarde votre volume réel ensemble avant de choisir.",
  },
  {
    q: "Je peux arrêter quand ?",
    a: (
      <>
        La facturation est mensuelle, sans durée minimale : vous arrêtez quand vous voulez, effectif à la fin du mois
        en cours. Les détails sont dans les{" "}
        <Link href="/conditions/" className="link">
          Conditions
        </Link>
        .
      </>
    ),
  },
];

export default function TarifsPage() {
  return (
    <>
      <section className="wrap pb-20 pt-8 md:pb-24 md:pt-14" aria-labelledby="tarifs-h1">
        <h1 id="tarifs-h1" className="display-xl max-w-[11em]">
          Trois tarifs. En dollars canadiens.
        </h1>
        <p className="lede mt-7 max-w-[34em]">
          Le prix du plan suit vos adresses, pas vos fonctionnalités. Toutes les fonctions (réception, avis,
          relances, habitués) sont incluses partout.
        </p>
        <div className="mt-14">
          <PricingTable locale="fr" variant="full" headingLevel="h2" />
        </div>
      </section>
      <section className="wrap grid gap-x-16 gap-y-8 pb-20 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:pb-24" aria-labelledby="pricing-faq-h2">
        <h2 id="pricing-faq-h2" className="display-lg">
          Les questions qu&apos;on nous pose sur les tarifs.
        </h2>
        <Faq items={FAQ_ITEMS} />
      </section>
      <section className="bg-ketchup text-white" aria-labelledby="pricing-human-h2">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-16 gap-y-8 py-16 md:py-20">
          <h2 id="pricing-human-h2" className="display-lg">
            Pas sûr ? Parlez à un humain.
          </h2>
          <Link href="/diagnostic/" className="btn btn-white btn-lg" data-track="cta_click" data-track-label="pricing_bottom">
            Diagnostic gratuit
          </Link>
        </div>
      </section>
    </>
  );
}
