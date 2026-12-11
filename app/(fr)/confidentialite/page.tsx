import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import LegalDocument, { type LegalSection } from "@/components/LegalDocument";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  locale: "fr",
  path: "/confidentialite/",
  title: "Confidentialité",
  description:
    "Comment RestoBoom recueille, utilise et protège vos données. Loi 25.",
});

const SECTIONS: LegalSection[] = [
  {
    h: "1. Qui nous sommes",
    body: "RestoBoom est une entreprise individuelle exploitée par Konstadinos Aivaliotis, à Laval (Québec).",
  },
  {
    h: "2. Données que nous recueillons",
    body: "Via le formulaire de diagnostic : votre nom, votre courriel, le nom de votre restaurant et, si vous les donnez, votre téléphone, votre nombre d'adresses et l'adresse de votre site ou fiche Google. On note aussi la provenance de la visite (paramètres UTM d'une campagne) et la version de la page affichée. Via le service : les données clients que vous importez ou connectez (fiches clients, conversations, avis, consentements). Des données techniques minimes (journaux) pour la sécurité et le fonctionnement.",
  },
  {
    h: "3. Pourquoi",
    body: "Répondre à vos demandes. Fournir, maintenir et améliorer le service. Facturer. Aucune vente de données. Aucune publicité.",
  },
  {
    h: "4. Où",
    body: "Les demandes de diagnostic sont conservées au Canada (Supabase, région Canada-Centre). Le site est servi par Vercel (États-Unis), qui traite des données techniques de connexion, comme votre adresse IP, pour afficher les pages. Les fournisseurs qui font fonctionner le service (ex. envoi de textos, traitement d'avis) sont listés dans notre document sous-traitants, transmis sur demande.",
  },
  {
    h: "5. Combien de temps",
    body: "Les demandes de diagnostic : 24 mois, puis on les supprime. Les données du service : pendant votre abonnement, puis 30 jours pour vous permettre de les exporter ou de les supprimer.",
  },
  {
    h: "6. Vos droits (Loi 25)",
    body: `Accès, rectification, suppression, portabilité : écrivez à ${CONTACT_EMAIL}. On répond dans les 30 jours. Ces droits sont aussi des fonctions du produit.`,
  },
  {
    h: "7. Textos et LCAP",
    body: "Aucun envoi commercial sans consentement. STOP ou ARRET, et c'est immédiat. Heures de paix : 21 h à 9 h.",
  },
  {
    h: "8. Cookies",
    body: "Ce site marketing n'utilise aucun témoin (cookie) ni traceur publicitaire, et ne vend aucune donnée. Avec votre accord seulement, une mesure d'audience sans témoin compte les visites et les clics, sans vous identifier ; vous pouvez changer d'avis en tout temps depuis le pied de page. Le stockage local du navigateur retient votre choix et la version de page affichée (test A/B). L'assistant du site (bouton « Questions ? ») répond automatiquement, à partir de réponses préparées, directement dans votre navigateur : vos messages ne nous sont pas envoyés et ne sont pas enregistrés. N'y écrivez pas vos coordonnées.",
  },
  {
    h: "9. Modifications",
    body: "On publiera toute modification ici, avec sa date.",
  },
  {
    h: "10. Contact",
    body: `Responsable de la protection des renseignements personnels : Konstadinos Aivaliotis, RestoBoom, Laval (Québec), Canada — ${CONTACT_EMAIL}. Dernière mise à jour : 01/12/2026.`,
  },
];

export default function ConfidentialitePage() {
  return <LegalDocument title="Vos données restent vos données." titleId="privacy-h1" draftNote="Version en langage clair, en attente de révision juridique." sections={SECTIONS} />;
}
