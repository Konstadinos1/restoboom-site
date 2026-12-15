/**
 * Copy for the two service lines beside video: « Appels IA » and « Sur mesure » (custom software, quote-only).
 * FR master / EN mirror. Appels IA is sold as a service at the owner's price (Dec 14 2026, after a competitor check:
 * $297 a month per location, no setup fee), with a demo request. Never claim clients already use it or quote results, never promise
 * orders, ROI, availability, dates or direct POS order entry, and send allergy questions to staff.
 */
import type { Locale } from "./i18n";
import { deepMapStrings, formatCad, frenchNonBreakingSpaces, PRICE_CAD } from "./content";

type Card = { t: string; d: string };
type Step = { h: string; p: string };
type Qa = { q: string; a: string };

export type AiCallsContent = {
  meta: { title: string; description: string };
  eyebrow: string;
  h1: string;
  lede: string;
  price: { monthly: string; monthlyUnit: string; setup: string; note: string };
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

/** Owner's price for Appels IA, CAD before tax, per location, no setup fee (Dec 14 2026). */
export const AI_CALLS_MONTHLY_CAD = PRICE_CAD.aiCalls;

const aiCallsFr: AiCallsContent = {
  meta: {
    title: "Appels IA : réponse aux appels pour restos rapides",
    description:
      "Un assistant qui répond aux appels de votre resto rapide en français et en anglais, et passe l'appel à votre équipe au besoin. 297\u00a0$ par mois par adresse, sans frais de mise en place.",
  },
  eyebrow: "Appels IA · réponse aux appels",
  h1: "Répondre au téléphone, même en plein rush.",
  lede:
    "Un assistant répond aux appels de votre resto quand l'équipe ne peut pas décrocher. Il répond en français ou en anglais aux questions simples, et passe l'appel à votre équipe dès qu'il le faut.",
  price: {
    monthly: formatCad(AI_CALLS_MONTHLY_CAD, "fr"),
    monthlyUnit: "par mois, par adresse",
    setup: "Aucuns frais de mise en place.",
    note: "Taxes en sus. La durée de l'entente et la résiliation sont écrites avant la mise en service.",
  },
  cta: "Demander une démo",
  audience: {
    h: "Pour qui ?",
    items: [
      { t: "Pizzerias à fort volume", d: "Le téléphone sonne sans arrêt le vendredi soir, et toute l'équipe est déjà au four et au comptoir." },
      { t: "Plusieurs adresses ou une franchise", d: "Les mêmes questions reviennent à chaque succursale : les heures, l'adresse, la zone de livraison." },
      { t: "Le téléphone qui sonne dans le vide", d: "À l'heure de pointe, personne ne peut décrocher, et le client raccroche." },
    ],
  },
  does: {
    h: "Ce que l'assistant fait",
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
      "On ne promet ni un nombre de commandes ni un rendement.",
    ],
  },
  steps: {
    h: "Comment ça marche",
    items: [
      { h: "Vous demandez une démo.", p: "Trois questions : vos appels par semaine, votre nombre d'adresses et votre façon de prendre les commandes aujourd'hui." },
      { h: "On prépare vos réponses.", p: "Heures, adresses, zone de livraison : vous approuvez tout ce que l'assistant dira avant qu'il réponde à un seul appel." },
      { h: "Tout est écrit avant de commencer.", p: "Le prix, la durée et le moment où l'appel passe à votre équipe sont écrits dans votre entente." },
    ],
  },
  faq: {
    h: "Les questions sur Appels IA.",
    items: [
      { q: "Combien ça coûte ?", a: "297\u00a0$ par mois, par adresse, taxes en sus. Aucuns frais de mise en place." },
      { q: "Est-ce que ça fonctionne avec ma caisse ?", a: "L'assistant n'entre aucune commande dans votre caisse. Dites-nous quel système vous utilisez dans la demande : on en parle pendant la démo." },
      { q: "Et si un client a une allergie ?", a: "L'assistant passe l'appel à votre équipe. Il ne confirme jamais qu'un plat est sans danger." },
      { q: "Je peux arrêter quand ?", a: "La durée de l'entente et la résiliation sont écrites avant la mise en service." },
      { q: "Quand est-ce que ça commence ?", a: "On ne fixe aucune date d'avance. Le calendrier se décide avec vous et s'écrit dans l'entente." },
    ],
  },
  apply: {
    h: "Demander une démo.",
    p: "Trois questions sur votre resto, plus vos coordonnées. On vous écrit dans les 2 jours ouvrables pour fixer la démo.",
    badge: "Sans engagement.",
  },
};

const aiCallsEn: AiCallsContent = {
  meta: {
    title: "AI calls: call answering for fast-food restaurants",
    description:
      "An assistant that answers your fast-food restaurant's calls in French and English and hands the call to your staff when needed. $297 a month per location, no setup fee.",
  },
  eyebrow: "AI calls · call answering",
  h1: "Answer the phone, even in the middle of the rush.",
  lede:
    "An assistant answers your restaurant's calls when the team can't pick up. It answers simple questions in French or English, and hands the call to your staff as soon as it needs to.",
  price: {
    monthly: formatCad(AI_CALLS_MONTHLY_CAD, "en"),
    monthlyUnit: "a month, per location",
    setup: "No setup fee.",
    note: "Plus tax. The agreement's term and cancellation are written down before it goes live.",
  },
  cta: "Book a demo",
  audience: {
    h: "Who is it for?",
    items: [
      { t: "High-volume pizzerias", d: "The phone rings nonstop on Friday night, and the whole team is already at the oven and the counter." },
      { t: "Several locations or a franchise", d: "Every location gets the same questions: the hours, the address, the delivery area." },
      { t: "The phone that rings out", d: "At rush hour nobody can pick up, and the customer hangs up." },
    ],
  },
  does: {
    h: "What the assistant does",
    items: [
      "It answers in French or English, in the caller's language.",
      "It answers simple questions from information you approve: hours, addresses, delivery area.",
      "It hands the call to your staff as soon as a question goes beyond what it knows, or when the caller asks for a person.",
      "An allergy question always goes to your staff: the assistant never confirms that a dish is safe.",
    ],
  },
  doesNot: {
    h: "What it doesn't do",
    items: ["It doesn't enter any order into your POS.", "It doesn't replace your team.", "We don't promise a number of orders or any return."],
  },
  steps: {
    h: "How it works",
    items: [
      { h: "You book a demo.", p: "Three questions: your calls per week, your number of locations and how you take orders today." },
      { h: "We prepare your answers.", p: "Hours, addresses, delivery area: you approve everything the assistant will say before it answers a single call." },
      { h: "Everything is in writing first.", p: "The price, the term and when a call goes to your staff are written into your agreement." },
    ],
  },
  faq: {
    h: "AI calls questions.",
    items: [
      { q: "How much does it cost?", a: "$297 a month, per location, plus tax. No setup fee." },
      { q: "Does it work with my POS?", a: "The assistant doesn't enter any order into your POS. Tell us which system you use in the request: we'll go over it in the demo." },
      { q: "What if a customer has an allergy?", a: "The assistant hands the call to your staff. It never confirms that a dish is safe." },
      { q: "Can I stop anytime?", a: "The agreement's term and cancellation are written down before it goes live." },
      { q: "When does it start?", a: "We don't set any date up front. The schedule is decided with you and written into the agreement." },
    ],
  },
  apply: {
    h: "Book a demo.",
    p: "Three questions about your restaurant, plus your contact details. We write back within 2 business days to set up the demo.",
    badge: "No commitment.",
  },
};

const customFr: CustomContent = {
  meta: {
    title: "Sur mesure : conseil et implantation IA pour restos",
    description:
      "Conseil en IA et implantation d'agents IA et de modèles de langage (LLM) pour la restauration rapide au Québec : une découverte payée d'abord, puis une soumission écrite. Sur soumission seulement.",
  },
  eyebrow: "Sur mesure · conseil et implantation IA",
  h1: "L'IA dans votre resto, là où elle vaut la peine.",
  lede: "On vous aide à voir où l'IA peut servir dans vos opérations, puis on implante les agents IA et les modèles de langage (LLM) qui s'y prêtent. Chaque projet est sur soumission.",
  examples: {
    h: "Le genre de projet dont on parle",
    items: [
      "Un plan IA : où l'IA vaut la peine dans votre resto, et où elle ne la vaut pas.",
      "Un agent IA qui répond aux questions de l'équipe à partir de vos procédures et de vos menus.",
      "Relier un modèle de langage (LLM) à vos outils pour automatiser une tâche faite à la main.",
    ],
  },
  steps: {
    h: "Comment ça marche",
    items: [
      { h: "Vous nous écrivez.", p: "Remplissez le formulaire, puis on parle de vos opérations et de vos outils au premier appel." },
      { h: "Une découverte payée d'abord.", p: "On regarde vos opérations, vos outils et vos données, et ce que l'IA peut faire ou non. Le prix de cette étape est fixé par écrit avant de commencer." },
      { h: "Une soumission écrite.", p: "Avant toute implantation, vous recevez une soumission : ce qu'on met en place, le prix et les étapes." },
    ],
  },
  note: "Aucun prix d'implantation n'est affiché : chaque projet est sur soumission. On ne promet aucun résultat ni aucune intégration d'avance, et vous approuvez ce qu'un agent IA dit ou fait avant sa mise en service.",
  closer: { h: "Parlons de votre projet IA.", cta: "Parlons-en" },
};
const customEn: CustomContent = {
  meta: {
    title: "Custom: AI consulting and implementation for restaurants",
    description:
      "AI consulting and implementation of AI agents and large language models (LLMs) for Québec fast-food restaurants: a paid discovery first, then a written quote. Quote only.",
  },
  eyebrow: "Custom · AI consulting and implementation",
  h1: "AI in your restaurant, where it's worth it.",
  lede: "We help you see where AI can help in your operations, then we implement the AI agents and large language models (LLMs) that fit. Every project is quoted.",
  examples: {
    h: "The kind of project we talk about",
    items: [
      "An AI plan: where AI is worth it in your restaurant, and where it isn't.",
      "An AI agent that answers your team's questions from your procedures and menus.",
      "Connecting a large language model (LLM) to your tools to automate a task done by hand.",
    ],
  },
  steps: {
    h: "How it works",
    items: [
      { h: "You write to us.", p: "Fill in the form, then we talk about your operations and your tools on the first call." },
      { h: "A paid discovery first.", p: "We look at your operations, tools and data, and at what AI can and can't do. The price of this step is set in writing before we start." },
      { h: "A written quote.", p: "Before any implementation, you get a quote: what we set up, the price and the steps." },
    ],
  },
  note: "No implementation price is shown: every project is quoted. We don't promise any result or integration up front, and you approve what an AI agent says or does before it goes live.",
  closer: { h: "Let's talk about your AI project.", cta: "Let's talk" },
};

export const AI_CALLS: Record<Locale, AiCallsContent> = { fr: deepMapStrings(aiCallsFr, frenchNonBreakingSpaces), en: aiCallsEn };
export const CUSTOM: Record<Locale, CustomContent> = { fr: deepMapStrings(customFr, frenchNonBreakingSpaces), en: customEn };
