import Link from "next/link";
import Faq, { type FaqItem } from "@/components/Faq";
import PricingTable from "@/components/PricingTable";
import ProposalNote from "@/components/ProposalNote";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  locale: "fr",
  path: "/tarifs/",
  title: "Forfaits",
  description:
    "Trois forfaits vidéo pour la restauration rapide au Québec, avec un bilan qui sépare les vues, les clics et les commandes reliées à la promo. Plus un forfait Lancement.",
});

const FAQ_ITEMS: FaqItem[] = [
  { q: "C'est quoi, un clip ?", a: "Une vidéo verticale courte, sous-titrée, prête à publier. La durée visée et le message sont fixés dans le brief, avant le tournage." },
  { q: "Que contient le bilan ?", a: "On compare avec quatre semaines semblables. Le bilan sépare les vues, les clics et les commandes confirmées qu'on peut relier au lien ou au code de la promo. Sans données fiables, on le dit, et on recommande de refaire, de changer ou d'arrêter la promo." },
  { q: "Une fois ou chaque mois : lequel choisir ?", a: "Lancement, une fois, pour un nouveau plat, une offre ou une saison. Un forfait mensuel pour publier régulièrement et ajuster d'un tournage à l'autre grâce au bilan." },
  { q: "La publication et la pub sont-elles incluses ?", a: "Non. Vous recevez les clips montés et un plan de sortie. La publication, la gestion de communauté et la publicité payante se discutent à part, et le budget publicitaire reste séparé de nos honoraires." },
  { q: "Je peux arrêter quand ?", a: "La durée et la résiliation du forfait mensuel sont écrites dans votre entente, avant le premier tournage." },
];

export default function TarifsPage() {
  return (
    <>
      <section className="wrap pb-20 pt-8 md:pb-24 md:pt-14" aria-labelledby="tarifs-h1">
        <h1 id="tarifs-h1" className="display-xl max-w-[11em]">
          Trois forfaits vidéo, un bilan chaque mois.
        </h1>
        <p className="lede mt-7 max-w-[34em]">
          On choisit un plat avec vous, on le filme chez vous et on montre aux clients où commander. Au bilan, on regarde ce qui s&apos;est vendu et ce qu&apos;on devrait essayer ensuite.
        </p>
        <ProposalNote locale="fr" id="videoReview" className="mt-8 max-w-[40em]" />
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
