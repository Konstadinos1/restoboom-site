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
    body: "Les présentes conditions régissent l'utilisation du site restoboom.com et du service RestoBoom : plateforme de croissance pour restaurants (réception, avis, relances, habitués).",
  },
  {
    h: "2. Le service",
    body: "RestoBoom répond aux clients par texto, courriel, Messenger, Instagram et clavardage, demande les avis après commande, suggère des réponses et des relances, et tient les fiches clients. Les ébauches d'avis et de relances ne partent qu'après votre approbation. La réception automatisée se présente comme automatisée.",
  },
  {
    h: "3. Tarifs et facturation",
    body: "Facturation mensuelle en dollars canadiens. TPS et TVQ en sus. Frais d'installation ponctuels selon le tarif choisi. Textos inclus par palier ; surplus facturés au segment.",
  },
  {
    h: "4. Résiliation",
    body: `L'abonnement est mensuel, sans durée minimale. Vous pouvez le résilier en tout temps en écrivant à ${CONTACT_EMAIL} : la résiliation prend effet à la fin du mois de facturation en cours, et rien n'est facturé ensuite. Le mois entamé n'est pas remboursé au prorata. Les frais d'installation couvrent un travail déjà fait et ne sont pas remboursables. Avant la fermeture du compte, vous pouvez exporter vos données.`,
  },
  {
    h: "5. Consentements",
    body: "Vous êtes responsable d'obtenir le consentement requis pour contacter vos clients (LCAP). Le service vérifie et trace le consentement avant chaque envoi et respecte immédiatement STOP et ARRET.",
  },
  {
    h: "6. Vos données",
    body: "Vos données et celles de vos clients restent les vôtres. Hébergement au Canada. Droits d'accès, de rectification et de suppression intégrés au produit (Loi 25).",
  },
  {
    h: "7. Utilisation acceptable",
    body: "Pas d'envoi sans consentement, pas de contenus illégaux, pas de contournement des heures de paix ou des désabonnements.",
  },
  {
    h: "8. Responsabilité",
    body: "Le service est fourni avec diligence, sans garantie de résultats commerciaux (commandes, avis, revenus). Rien ici ne limite ce qui ne peut l'être par la loi.",
  },
  {
    h: "9. Droit applicable",
    body: "Les présentes conditions sont régies par les lois du Québec et du Canada. Tout litige relève des tribunaux du district judiciaire de Laval.",
  },
  {
    h: "10. Contact",
    body: `RestoBoom, entreprise individuelle de Konstadinos Aivaliotis, Laval (Québec), Canada — ${CONTACT_EMAIL}. Dernière mise à jour : 01/12/2026.`,
  },
];

export default function ConditionsPage() {
  return <LegalDocument kicker="Conditions" title="Conditions d'utilisation." titleId="terms-h1" draftNote="Version en langage clair, en attente de révision juridique." sections={SECTIONS} />;
}
