/**
 * Copy for the two service lines beside video: « Appels IA » (an invitation-only pilot, sold by application) and
 * « Sur mesure » (custom software, quote-only). FR master / EN mirror. Owner's rules, Dec 13 2026: never say the
 * calls service is live with clients, never promise orders, ROI, availability, dates or direct POS order entry,
 * show no price for either line, and send allergy questions to staff.
 */
import type { Locale } from "./i18n";
import { deepMapStrings, frenchNonBreakingSpaces } from "./content";

type Card = { t: string; d: string };
type Step = { h: string; p: string };
type Qa = { q: string; a: string };

export type AiCallsContent = {
  meta: { title: string; description: string };
  eyebrow: string;
  h1: string;
  lede: string;
  status: string;
  cta: string;
  audience: { h: string; items: readonly Card[] };
  does: { h: string; items: readonly string[] };
  doesNot: { h: string; items: readonly string[] };
  steps: { h: string; items: readonly Step[] };
  faq: { h: string; items: readonly Qa[] };
  apply: { h: string; p: string; badge: string };
};

export type CustomContent = {
  meta: { title: string; description: string };
  eyebrow: string;
  h1: string;
  lede: string;
  examples: { h: string; items: readonly string[] };
  steps: { h: string; items: readonly Step[] };
  note: string;
  closer: { h: string; cta: string };
};

const aiCallsFr: AiCallsContent = {
  meta: {
    title: "Appels IA : projet pilote pour restos rapides",
    description:
      "Projet pilote sur invitation pour la restauration rapide au Québec : un assistant qui répond aux appels en français et en anglais et passe l'appel à votre équipe au besoin. Candidature en trois questions.",
  },
  eyebrow: "Appels IA · projet pilote sur invitation",
  h1: "Répondre au téléphone, même en plein rush.",
  lede:
    "On met à l'essai un assistant qui répond aux appels de votre resto quand l'équipe ne peut pas décrocher. Il répond en français ou en anglais aux questions simples, et passe l'appel à votre équipe dès qu'il le faut.",
  status:
    "Projet pilote sur invitation. Ce service n'est pas encore offert à nos clients : on choisit quelques restos rapides pour l'essayer avec nous, sur candidature.",
  cta: "Poser ma candidature",
  audience: {
    h: "Pour qui ?",
    items: [
      { t: "Pizzerias à fort volume", d: "Le téléphone sonne sans arrêt le vendredi soir, et toute l'équipe est déjà au four et au comptoir." },
      { t: "Plusieurs adresses ou une franchise", d: "Les mêmes questions reviennent à chaque succursale : les heures, l'adresse, la zone de livraison." },
      { t: "Le téléphone qui sonne dans le vide", d: "À l'heure de pointe, personne ne peut décrocher, et vous voulez savoir si un assistant peut aider." },
    ],
  },
  does: {
    h: "Ce que l'assistant fait pendant le pilote",
    items: [
      "Il répond en français ou en anglais, dans la langue de la personne qui appelle.",
      "Il répond aux questions simples à partir des informations que vous approuvez : heures, adresses, zone de livraison.",
      "Il passe l'appel à votre équipe dès que la question sort de ce qu'il sait, ou quand la personne demande à parler à quelqu'un.",
      "Une question d'allergie va toujours à votre équipe : l'assistant ne confirme jamais qu'un plat est sans danger.",
    ],
  },
  doesNot: {
    h: "Ce qu'il ne fait pas",
    items: [
      "Il n'entre aucune commande dans votre caisse.",
      "Il ne remplace pas votre équipe.",
      "On ne promet ni plus de commandes ni un rendement : le pilote sert justement à voir ce que ça donne chez vous.",
    ],
  },
  steps: {
    h: "Comment se passe le pilote",
    items: [
      { h: "Vous posez votre candidature.", p: "Trois questions : vos appels par semaine, votre nombre d'adresses et votre façon de prendre les commandes aujourd'hui." },
      { h: "On vous rappelle.", p: "Pour voir ensemble si votre resto convient au pilote. Une candidature ne garantit pas une place." },
      { h: "Tout est écrit avant de commencer.", p: "Si on part ensemble, la durée, le prix et les règles du pilote sont écrits dans une entente, avant le premier jour." },
    ],
  },
  faq: {
    h: "Les questions sur le projet pilote.",
    items: [
      { q: "Combien ça coûte ?", a: "Pendant la phase pilote, aucun prix n'est affiché. Il se discute au premier appel et s'écrit dans l'entente, avant de commencer." },
      { q: "Est-ce déjà en place dans d'autres restos ?", a: "Non. C'est un projet pilote : on cherche les premiers restos rapides pour l'essayer avec nous." },
      { q: "Est-ce que ça fonctionne avec ma caisse ?", a: "Pendant le pilote, l'assistant n'entre aucune commande dans votre caisse. Dites-nous quel système vous utilisez dans la candidature : ça nous aide à voir si le pilote convient à votre resto." },
      { q: "Et si un client a une allergie ?", a: "L'assistant passe l'appel à votre équipe. Il ne confirme jamais qu'un plat est sans danger." },
      { q: "Quand est-ce que ça commence ?", a: "On ne fixe aucune date d'avance. Le calendrier du pilote se décide avec vous et s'écrit dans l'entente." },
    ],
  },
  apply: {
    h: "Demander une place au projet pilote.",
    p: "Trois questions sur votre resto, plus vos coordonnées. On lit chaque candidature et on vous écrit dans les 2 jours ouvrables.",
    badge: "Sur candidature. Sans engagement.",
  },
};

const aiCallsEn: AiCallsContent = {
  meta: {
    title: "AI calls: a pilot for fast-food restaurants",
    description:
      "Invitation-only pilot for Québec fast-food restaurants: an assistant that answers calls in French and English and hands the call to your staff when needed. Apply in three questions.",
  },
  eyebrow: "AI calls · invitation-only pilot",
  h1: "Answer the phone, even in the middle of the rush.",
  lede:
    "We're testing an assistant that answers your restaurant's calls when the team can't pick up. It answers simple questions in French or English, and hands the call to your staff as soon as it needs to.",
  status:
    "Invitation-only pilot. This service isn't offered to our clients yet: we're choosing a few fast-food restaurants to try it with us, by application.",
  cta: "Apply now",
  audience: {
    h: "Who is it for?",
    items: [
      { t: "High-volume pizzerias", d: "The phone rings nonstop on Friday night, and the whole team is already at the oven and the counter." },
      { t: "Several locations or a franchise", d: "Every location gets the same questions: the hours, the address, the delivery area." },
      { t: "The phone that rings out", d: "At rush hour nobody can pick up, and you want to know whether an assistant can help." },
    ],
  },
  does: {
    h: "What the assistant does during the pilot",
    items: [
      "It answers in French or English, in the caller's language.",
      "It answers simple questions from information you approve: hours, addresses, delivery area.",
      "It hands the call to your staff as soon as a question goes beyond what it knows, or when the caller asks for a person.",
      "An allergy question always goes to your staff: the assistant never confirms that a dish is safe.",
    ],
  },
  doesNot: {
    h: "What it doesn't do",
    items: [
      "It doesn't enter any order into your POS.",
      "It doesn't replace your team.",
      "We don't promise more orders or any return: the pilot is there to see what it does at your restaurant.",
    ],
  },
  steps: {
    h: "How the pilot works",
    items: [
      { h: "You apply.", p: "Three questions: your calls per week, your number of locations and how you take orders today." },
      { h: "We call you back.", p: "To see together whether your restaurant fits the pilot. Applying doesn't guarantee a spot." },
      { h: "Everything is in writing first.", p: "If we go ahead, the pilot's length, price and rules are written into an agreement before day one." },
    ],
  },
  faq: {
    h: "Pilot questions.",
    items: [
      { q: "How much does it cost?", a: "No price is shown during the pilot phase. It's discussed on the first call and written into the agreement before we start." },
      { q: "Is it already running at other restaurants?", a: "No. It's a pilot: we're looking for the first fast-food restaurants to try it with us." },
      { q: "Does it work with my POS?", a: "During the pilot, the assistant doesn't enter any order into your POS. Tell us which system you use in the application: it helps us see whether the pilot fits your restaurant." },
      { q: "What if a customer has an allergy?", a: "The assistant hands the call to your staff. It never confirms that a dish is safe." },
      { q: "When does it start?", a: "We don't set any date up front. The pilot's schedule is decided with you and written into the agreement." },
    ],
  },
  apply: {
    h: "Apply for a pilot spot.",
    p: "Three questions about your restaurant, plus your contact details. We read every application and write back within 2 business days.",
    badge: "By application. No commitment.",
  },
};

const customFr: CustomContent = {
  meta: {
    title: "Sur mesure : logiciels et intégrations pour restos",
    description:
      "Logiciels et intégrations sur mesure pour la restauration rapide au Québec : une découverte payée d'abord, puis une soumission écrite avant tout développement. Sur soumission seulement.",
  },
  eyebrow: "Sur mesure · sur soumission",
  h1: "Un besoin qui ne rentre pas dans un forfait ?",
  lede: "Un outil interne, un lien entre deux systèmes, une tâche à automatiser dans votre resto : on en parle, et chaque projet est sur soumission.",
  examples: {
    h: "Le genre de besoin dont on parle",
    items: [
      "Relier deux systèmes qui ne se parlent pas.",
      "Un petit outil interne pour l'équipe ou les succursales.",
      "Automatiser une tâche faite à la main chaque semaine.",
    ],
  },
  steps: {
    h: "Comment ça marche",
    items: [
      { h: "Vous nous écrivez.", p: "Remplissez le formulaire, puis on parle de votre besoin et de vos systèmes au premier appel." },
      { h: "Une découverte payée d'abord.", p: "On clarifie le besoin, ce qui est en place et ce qui est faisable. Le prix de cette étape est fixé par écrit avant de commencer." },
      { h: "Une soumission écrite.", p: "Avant tout développement, vous recevez une soumission : ce qu'on construit, le prix et les étapes." },
    ],
  },
  note: "Aucun prix de développement n'est affiché : chaque projet est sur soumission. On ne promet aucune intégration d'avance.",
  closer: { h: "Parlons de votre projet.", cta: "Parlons-en" },
};

const customEn: CustomContent = {
  meta: {
    title: "Custom: software and integrations for restaurants",
    description:
      "Custom software and integrations for Québec fast-food restaurants: a paid discovery first, then a written quote before any build. Quote only.",
  },
  eyebrow: "Custom · quote only",
  h1: "A need that doesn't fit a package?",
  lede: "An internal tool, a link between two systems, a task to automate at your restaurant: let's talk, and every project is quoted.",
  examples: {
    h: "The kind of need we talk about",
    items: ["Connecting two systems that don't talk to each other.", "A small internal tool for the team or the locations.", "Automating a task done by hand every week."],
  },
  steps: {
    h: "How it works",
    items: [
      { h: "You write to us.", p: "Fill in the form, then we talk about your need and your systems on the first call." },
      { h: "A paid discovery first.", p: "We clarify the need, what's in place and what's doable. The price of this step is set in writing before we start." },
      { h: "A written quote.", p: "Before any build, you get a quote: what we build, the price and the steps." },
    ],
  },
  note: "No build price is shown: every project is quoted. We don't promise any integration up front.",
  closer: { h: "Let's talk about your project.", cta: "Let's talk" },
};

export const AI_CALLS: Record<Locale, AiCallsContent> = { fr: deepMapStrings(aiCallsFr, frenchNonBreakingSpaces), en: aiCallsEn };
export const CUSTOM: Record<Locale, CustomContent> = { fr: deepMapStrings(customFr, frenchNonBreakingSpaces), en: customEn };
