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
    body: "Via le formulaire de diagnostic : votre nom, votre courriel, le nom de votre restaurant et, si vous les donnez, votre téléphone, votre nombre d'adresses et l'adresse de votre site ou fiche Google. On note aussi la provenance de la visite (paramètres UTM d'une campagne) et la version de la page affichée. Via le service : les contenus que vous nous transmettez (menus, logos, photos), les images et vidéos tournées chez vous, qui peuvent montrer des personnes, nos échanges pour l'approbation des clips, et les statistiques de vos publications que vous partagez avec nous pour le bilan. Des données techniques minimes (journaux) pour la sécurité et le fonctionnement.",
  },
  {
    h: "3. Pourquoi",
    body: "Répondre à vos demandes. Planifier, filmer, monter et livrer vos clips, et préparer le bilan. Facturer. Aucune vente de données. Aucune publicité.",
  },
  {
    h: "4. Où",
    body: "Les demandes de diagnostic sont conservées au Canada (Supabase, région Canada-Centre). Le site est servi par Vercel (États-Unis), qui traite des données techniques de connexion, comme votre adresse IP, pour afficher les pages. Les fournisseurs qui nous aident à fournir le service (ex. stockage et montage des vidéos) sont listés dans notre document sous-traitants, transmis sur demande.",
  },
  {
    h: "5. Combien de temps",
    body: "Les demandes de diagnostic : 24 mois, puis on les supprime. Les données du service, dont les images de tournage : pendant notre entente, puis selon ce qu'elle prévoit, ou sur demande de suppression.",
  },
  {
    h: "6. Vos droits (Loi 25)",
    body: `Accès, rectification, suppression, portabilité : écrivez à ${CONTACT_EMAIL}. On répond dans les 30 jours.`,
  },
  {
    h: "7. Personnes filmées",
    body: "On ne filme personne qui refuse de l'être. Si vous apparaissez dans une image tournée par RestoBoom et souhaitez y accéder ou en demander le retrait, écrivez-nous à l'adresse ci-dessous.",
  },
  {
    h: "8. Cookies",
    body: "Ce site marketing n'utilise aucun témoin (cookie) ni traceur publicitaire, et ne vend aucune donnée. À votre première visite, une bannière au bas de la page vous demande votre accord, avec « Accepter » et « Refuser ». Tant que vous n'avez pas accepté, rien n'est mesuré et rien n'est conservé dans votre navigateur, sauf votre choix lui-même. Avec votre accord seulement, une mesure d'audience sans témoin compte les visites et les clics, sans vous identifier, et le stockage local du navigateur retient la version de page affichée (test A/B) et la provenance de la visite. Vous pouvez changer d'avis en tout temps avec « Gérer les témoins », au pied de page ; si vous refusez, ces données sont effacées de votre navigateur. L'assistant du site (bouton « Questions ? ») répond automatiquement, à partir de réponses préparées, directement dans votre navigateur : vos messages ne nous sont pas envoyés et ne sont pas enregistrés. N'y écrivez pas vos coordonnées.",
  },
  {
    h: "9. Modifications",
    body: "On publiera toute modification ici, avec sa date.",
  },
  {
    h: "10. Contact",
    body: `Responsable de la protection des renseignements personnels : Konstadinos Aivaliotis, RestoBoom, Laval (Québec), Canada — ${CONTACT_EMAIL}. Dernière mise à jour : 11/12/2026.`,
  },
];

export default function ConfidentialitePage() {
  return <LegalDocument title="Vos données restent vos données." titleId="privacy-h1" sections={SECTIONS} />;
}
