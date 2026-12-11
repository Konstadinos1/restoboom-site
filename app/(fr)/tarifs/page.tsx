import Link from "next/link";
import Faq, { type FaqItem } from "@/components/Faq";
import PricingTable from "@/components/PricingTable";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  locale: "fr",
  path: "/tarifs/",
  title: "Forfaits",
  description:
    "Deux forfaits pour pizzerias, casse-croûtes et restos au volant : stratégie + tournage, ou stratégie + contenu mensuel. Sur soumission, en dollars canadiens.",
});

const FAQ_ITEMS: FaqItem[] = [
  { q: "Pourquoi aucun prix affiché ?", a: "Chaque resto est différent : déplacements, heures de tournage, nombre de clips, révisions. On estime le travail, puis on vous envoie une soumission écrite." },
  { q: "Une fois ou chaque mois : lequel choisir ?", a: "Une fois, pour lancer un plat, une offre ou une saison. Chaque mois, pour publier régulièrement et ajuster d'un tournage à l'autre grâce au bilan." },
  { q: "La publication et la pub sont-elles incluses ?", a: "Non. Vous recevez les clips montés et un plan de sortie. La publication, la gestion de communauté et la publicité payante se discutent à part, et le budget publicitaire reste séparé de nos honoraires." },
  { q: "Je peux arrêter quand ?", a: "La durée et la résiliation du forfait mensuel sont écrites dans votre entente, avant le premier tournage." },
];

export default function TarifsPage() {
  return (
    <>
      <section className="wrap pb-20 pt-8 md:pb-24 md:pt-14" aria-labelledby="tarifs-h1">
        <h1 id="tarifs-h1" className="display-xl max-w-[11em]">
          Deux forfaits, sur soumission.
        </h1>
        <p className="lede mt-7 max-w-[34em]">
          Une fois pour lancer une campagne, ou chaque mois pour garder le rythme. Dans les deux cas, on planifie, on filme chez vous et on monte.
        </p>
        <div className="mt-14">
          <PricingTable locale="fr" variant="full" headingLevel="h2" />
        </div>
      </section>
      <section className="wrap grid gap-x-16 gap-y-8 pb-20 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:pb-24" aria-labelledby="pricing-faq-h2">
        <h2 id="pricing-faq-h2" className="display-lg">
          Les questions qu&apos;on nous pose sur les forfaits.
        </h2>
        <Faq items={FAQ_ITEMS} />
      </section>
      <section className="bg-ketchup text-white" aria-labelledby="pricing-human-h2">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-16 gap-y-8 py-16 md:py-20">
          <h2 id="pricing-human-h2" className="display-lg">
            Pas sûr ? Parlez à un humain.
          </h2>
          <Link href="/diagnostic/" className="btn btn-white btn-lg" data-track="cta_click" data-track-label="pricing_bottom">
            Parlons-en
          </Link>
        </div>
      </section>
    </>
  );
}
