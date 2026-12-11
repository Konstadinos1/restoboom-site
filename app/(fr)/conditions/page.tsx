import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import LegalDocument, { type LegalSection } from "@/components/LegalDocument";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  locale: "fr",
  path: "/conditions/",
  title: "Conditions",
  description:
    "Conditions d'utilisation du site et du service RestoBoom.",
});

const SECTIONS: LegalSection[] = [
  {
    h: "1. Objet",
    body: "Les présentes conditions régissent l'utilisation du site restoboom.com et du service RestoBoom : stratégie marketing, tournage sur place et montage de vidéos courtes pour la restauration rapide au Québec.",
  },
  {
    h: "2. Le service",
    body: "Selon le forfait choisi, RestoBoom prépare un brief de stratégie, filme sur place et livre des clips verticaux sous-titrés, avec un plan de sortie ou un bilan. Les livrables, le nombre de révisions, les droits sur les images et les délais sont écrits dans votre entente avant le premier tournage. Aucun clip ne sort sans votre approbation. La publication, la gestion de communauté et la publicité payante ne sont pas incluses, sauf entente distincte.",
  },
  {
    h: "3. Tarifs et facturation",
    body: "Prix en dollars canadiens, TPS et TVQ en sus. Les forfaits mensuels sont facturés chaque mois ; le forfait Lancement est facturé une fois. Hors de Laval et du Grand Montréal, les déplacements sont en sus. Les modalités de paiement sont précisées dans votre entente. Votre budget publicitaire, s'il y en a un, reste séparé de nos honoraires.",
  },
  {
    h: "4. Durée et résiliation",
    body: `La durée et les conditions de résiliation d'un forfait mensuel sont écrites dans votre entente, avant le premier tournage. Pour résilier, écrivez à ${CONTACT_EMAIL}. Un tournage déjà fait ou des clips déjà livrés restent dus.`,
  },
  {
    h: "5. Tournage et personnes filmées",
    body: "Avant chaque tournage, on confirme par écrit avec vous qui apparaît à l'écran, la musique et l'usage prévu des images. Vous êtes responsable d'informer vos employés et clients présents, et d'obtenir l'accord des personnes que vous souhaitez voir à l'écran. On ne filme personne qui refuse de l'être.",
  },
  {
    h: "6. Vos contenus et les droits",
    body: "Vous garantissez avoir le droit d'utiliser les marques, logos, menus et autres contenus que vous nous fournissez. Les droits d'utilisation des clips livrés et des images de tournage sont précisés dans votre entente.",
  },
  {
    h: "7. Utilisation acceptable",
    body: "Pas de contenus illégaux, trompeurs ou qui portent atteinte aux droits d'autrui. On peut refuser de filmer ou de livrer un contenu qui ne respecte pas cette règle.",
  },
  {
    h: "8. Responsabilité",
    body: "Le service est fourni avec diligence, sans garantie de résultats commerciaux (vues, commandes, revenus). Rien ici ne limite ce qui ne peut l'être par la loi.",
  },
  {
    h: "9. Droit applicable",
    body: "Les présentes conditions sont régies par les lois du Québec et du Canada. Tout litige relève des tribunaux du district judiciaire de Laval.",
  },
  {
    h: "10. Contact",
    body: `RestoBoom, entreprise individuelle de Konstadinos Aivaliotis, Laval (Québec), Canada — ${CONTACT_EMAIL}. Dernière mise à jour : 11/12/2026.`,
  },
];

export default function ConditionsPage() {
  return <LegalDocument title="Conditions d'utilisation." titleId="terms-h1" draftNote="Version en langage clair, en attente de révision juridique." sections={SECTIONS} />;
}
