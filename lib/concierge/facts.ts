/**
 * The concierge's approved fact sheet. Every answer restates site copy that the copy deck's claim register already
 * covers (docs/copy-deck.md), or says plainly that something is not offered or not known. Rules, from the owner's
 * Dec 11 2026 brief: no prices typed in the chat (the owner chose, Dec 11, to point to the Forfaits page), never say
 * Messenger or any other channel is live, no promises of integrations, ROI, availability or dates. Dec 14 2026: the
 * owner sells « Appels IA » as a service with its price on its own page; the assistant points there for the price and
 * the demo request, never claims clients already use it, never promises orders, and sends allergy questions to staff.
 * Dec 16 2026: order-taking into the POS (or a kitchen tablet or printer) is a separate option on Appels IA, on quote and
 * only after a test with the restaurant's own POS; no live integration or payment is claimed and no POS brand is named.
 * « Sur mesure » (AI consulting) is quote-only, with a paid assessment of one task first.
 */
import type { Locale } from "../i18n";

export type Bilingual = Record<Locale, string>;
/** Service pages the assistant can send a visitor to (routes in components/home/shared.tsx). */
export type PageLink = "aiCalls" | "custom";

export type OptionId =
  | "services"
  | "guide"
  | "demos"
  | "human"
  | "svc-growth"
  | "svc-ai"
  | "svc-software"
  | "demo-pizzeria"
  | "demo-franchise"
  | "demo-exit"
  | "restart";

export type Intent = {
  id: string;
  /** Normalized (lowercase, no accents) words or phrases, French and English together. */
  keywords: readonly string[];
  answer: Bilingual;
  formLink?: boolean;
  /** Adds a "See the packages" button to the pricing page: prices live there, never in the chat. */
  pricingLink?: boolean;
  /** Adds a button to a service page of its own. */
  pageLink?: PageLink;
  options?: readonly OptionId[];
};

const START_OPTIONS: readonly OptionId[] = ["services", "guide", "demos", "human"];

export const OPTION_LABELS: Record<OptionId, Bilingual> = {
  services: { fr: "Vos services", en: "Your services" },
  guide: { fr: "Par où commencer ?", en: "Where do I start?" },
  demos: { fr: "Essayer une démo", en: "Try a demo" },
  human: { fr: "Parler à quelqu'un", en: "Talk to someone" },
  "svc-growth": { fr: "Croissance de resto", en: "Restaurant growth" },
  "svc-ai": { fr: "Appels IA", en: "AI calls" },
  "svc-software": { fr: "Sur mesure", en: "Custom" },
  "demo-pizzeria": { fr: "Démo : menu de pizzeria", en: "Demo: pizzeria menu" },
  "demo-franchise": { fr: "Démo : débordement de franchise", en: "Demo: franchise overflow" },
  "demo-exit": { fr: "Quitter la démo", en: "Leave the demo" },
  restart: { fr: "Recommencer", en: "Start over" },
};

export const GREETING: Bilingual = {
  fr: "Bonjour ! Je suis l'assistant automatisé du site RestoBoom, pas une personne. Je réponds seulement à partir de nos informations approuvées. Qu'est-ce que je peux vous expliquer ?",
  en: "Hi! I'm the RestoBoom website's automated assistant, not a person. I only answer from our approved information. What can I explain?",
};

export const SERVICE_ANSWERS: Record<"svc-growth" | "svc-ai" | "svc-software", Bilingual> = {
  "svc-growth": {
    fr: "Croissance de resto (offert) : on définit votre public, vos plats vedettes et l'objectif, on vient filmer chez vous à l'heure qui dérange le moins le service, puis on monte des clips verticaux sous-titrés, en français québécois d'abord. Rien ne sort sans votre OK. Les prix sont sur la page Forfaits.",
    en: "Restaurant growth (offered): we define your audience, your signature items and the goal, film at your shop at the time that least disrupts service, then edit captioned vertical clips, Québec French first. Nothing goes out without your OK. Prices are on the Packages page.",
  },
  "svc-ai": {
    fr: "Appels IA : un assistant répond aux appels de votre resto en français et en anglais, et passe l'appel à votre équipe au besoin. Avec l'option Prise de commandes, sur soumission après un essai avec votre caisse, il prend la commande, la relit au client et l'envoie dans votre caisse ou en cuisine. Le prix est sur la page Appels IA, où vous pouvez demander une démo.",
    en: "AI calls: an assistant answers your restaurant's calls in French and English and hands the call to your staff when needed. With the order-taking option, quoted after a test with your POS, it takes the order, reads it back to the customer and sends it to your POS or the kitchen. The price is on the AI calls page, where you can book a demo.",
  },
  "svc-software": {
    fr: "Sur mesure (sur soumission) : conseil en IA et implantation d'agents IA et de modèles de langage (LLM) pour votre resto. On commence par un diagnostic payé d'une seule tâche, chiffré par écrit. L'implantation se fait sur une soumission séparée. On ne promet aucun résultat ni aucune intégration d'avance.",
    en: "Custom (quote only): AI consulting and implementation of AI agents and large language models (LLMs) for your restaurant. We start with a paid assessment of one task, quoted in writing. Implementation is quoted separately. We don't promise any result or integration up front.",
  },
};

export const SERVICES_OVERVIEW: Bilingual = {
  fr: "RestoBoom a trois volets. La croissance de resto est offerte aujourd'hui : stratégie et vidéos courtes pour la restauration rapide au Québec. Appels IA répond aux appels de votre resto, et le Sur mesure se fait sur soumission. Lequel voulez-vous voir ?",
  en: "RestoBoom has three lines. Restaurant growth is offered today: strategy and short-form video for Québec fast food. AI calls answers your restaurant's phone, and Custom work is quote only. Which one do you want to see?",
};

export const HUMAN_HANDOFF: Bilingual = {
  fr: "Le premier pas, c'est un appel pour parler de votre resto, sans engagement. Pour le demander, remplissez le formulaire : une personne de l'équipe vous répond. Je ne peux pas prendre vos coordonnées ici.",
  en: "The first step is a call about your restaurant, no commitment. To ask for one, fill in the form: someone on the team writes back. I can't take your contact details here.",
};

export const UNKNOWN: Bilingual = {
  fr: "Je n'ai pas cette réponse dans nos informations approuvées, et je préfère ne pas deviner. Posez la question à l'équipe dans le formulaire.",
  en: "I don't have that answer in our approved information, and I'd rather not guess. Ask the team in the form.",
};

export const CONTACT_DETAILS_REFUSED: Bilingual = {
  fr: "Pour protéger vos renseignements, n'écrivez pas de courriel ni de numéro ici : je les ai masqués et rien n'est gardé. Pour qu'on vous écrive, utilisez le formulaire.",
  en: "To protect your information, please don't type an email or phone number here: I masked it and nothing is kept. If you want us to write back, use the form.",
};

export const RATE_LIMITED: Bilingual = {
  fr: "Vous allez vite ! Attendez une minute avant de réécrire, ou passez directement par le formulaire.",
  en: "You're going fast! Wait a minute before writing again, or go straight to the form.",
};

export const LANGUAGE_SWITCHED: Bilingual = {
  fr: "Parfait, on continue en français.",
  en: "Sure, let's continue in English.",
};

export const MASK: Bilingual = { fr: "[coordonnées masquées]", en: "[details masked]" };

/** Ordered: when two intents score the same, the first one wins. */
/** A price question about Appels IA: the price lives on the Appels IA page, never in the chat. */
export const AI_CALLS_PRICE_INTENT: Intent = {
  id: "ai-calls-price",
  keywords: [],
  answer: {
    fr: "Le prix d'Appels IA est sur la page Appels IA, où vous pouvez aussi demander une démo. Les forfaits vidéo sont sur la page Forfaits.",
    en: "The AI calls price is on the AI calls page, where you can also book a demo. The video plans are on the Packages page.",
  },
  pageLink: "aiCalls",
  pricingLink: true,
};

export const INTENTS: readonly Intent[] = [
  {
    id: "bot",
    keywords: ["robot", "es tu humain", "etes vous humain", "une vraie personne", "are you a bot", "are you human", "a real person", "who am i talking", "qui me parle"],
    answer: {
      fr: "Je suis un assistant automatisé, pas une personne. Je réponds à partir des informations approuvées de RestoBoom. Pour une vraie personne, c'est le formulaire.",
      en: "I'm an automated assistant, not a person. I answer from RestoBoom's approved information. For a real person, use the form.",
    },
    formLink: true,
  },
  {
    id: "channels",
    keywords: ["messenger", "facebook", "whatsapp", "instagram dm", "texto", "sms"],
    answer: {
      fr: "Ce n'est pas offert présentement. Pour joindre RestoBoom, le formulaire du site est le bon chemin.",
      en: "That isn't offered right now. To reach RestoBoom, the website form is the way to go.",
    },
    formLink: true,
  },
  {
    id: "price",
    keywords: ["prix", "cout", "coute", "combien", "tarif", "tarifs", "forfait", "forfaits", "budget", "soumission", "price", "prices", "pricing", "cost", "how much", "quote", "package", "packages", "rabais", "discount"],
    answer: {
      fr: "Nos prix sont sur la page Forfaits : trois forfaits vidéo par mois et un forfait Lancement, taxes en sus. Plusieurs adresses ou un besoin particulier : sur soumission, par le formulaire.",
      en: "Our prices are on the Packages page: three monthly video plans and a one-time Launch package, plus tax. Several locations or a special request: quoted through the form.",
    },
    formLink: true,
    pricingLink: true,
  },
  {
    id: "guarantee",
    keywords: ["garantie", "garantir", "garantissez", "roi", "rendement", "viral", "virale", "guarantee", "guaranteed", "return on investment", "more sales", "plus de ventes"],
    answer: {
      fr: "Non. Personne ne peut garantir qu'un clip devienne viral ni qu'il fasse vendre, et je ne promets aucun rendement. RestoBoom s'engage sur la stratégie, le tournage, le montage et un rapport honnête.",
      en: "No. Nobody can guarantee a clip goes viral or sells, and I don't promise any return. RestoBoom commits to the strategy, the shoot, the edit and an honest report.",
    },
  },
  {
    id: "timing",
    keywords: ["quand", "delai", "delais", "disponible", "disponibilite", "date", "dates", "when", "how soon", "how long", "turnaround", "available", "availability"],
    answer: {
      fr: "Je ne peux pas vous donner de date ni de disponibilité. La plage de tournage se convient avec vous d'avance. Pour savoir quand on peut commencer, demandez-le dans le formulaire.",
      en: "I can't give you a date or availability. The shoot window is agreed with you in advance. To find out when we could start, ask in the form.",
    },
    formLink: true,
  },
  {
    id: "posting",
    keywords: ["publier", "publiez", "publication", "publications", "gestion de communaute", "publicite", "pub", "post", "posting", "ads", "community management"],
    answer: {
      fr: "Pas par défaut. Vous recevez les clips montés et un plan de sortie. La publication, la gestion de communauté et la publicité payante se discutent à part.",
      en: "Not by default. You get the edited clips and a release plan. Posting, community management and paid ads are discussed separately.",
    },
  },
  {
    id: "approval",
    keywords: ["approuver", "approbation", "approuve", "revision", "revisions", "droits", "musique", "approve", "approval", "rights", "music"],
    answer: {
      fr: "Chaque montage vous est soumis avant sa sortie. Avant de filmer, on confirme par écrit qui apparaît à l'écran, la musique et l'usage des images. Le nombre de révisions est écrit dans l'entente.",
      en: "Every edit is sent to you before release. Before we film, we confirm in writing who appears on camera, the music and how the footage can be used. The number of revisions is written into the agreement.",
    },
  },
  {
    id: "report",
    keywords: ["rapport", "resultats", "mesure", "mesurer", "statistiques", "report", "results", "measure", "analytics", "stats"],
    answer: {
      fr: "Le rapport a trois couches, séparées : la portée locale et les partages ; les clics vers le menu et les appels confirmés ; les commandes associées à un lien ou à un code. Quand on ne peut pas mesurer quelque chose, on vous le dit.",
      en: "The report has three separate layers: local reach and shares; menu clicks and confirmed calls; orders matched to a link or a code. When something can't be measured, we tell you.",
    },
  },
  {
    id: "ai-calls",
    keywords: ["appels ia", "appel ia", "ai calls", "ai call", "voix", "vocal", "vocale", "voice", "repondeur", "standard telephonique", "phone bot", "phone ai", "call overflow", "repondre au telephone", "repondre aux appels", "answer the phone", "answer calls", "answering calls", "demo appels", "demo ia", "ai phone", "ia telephone", "appels telephoniques ia", "prise de commande", "prise de commandes", "prendre les commandes", "prendre des commandes", "prend les commandes", "commande au telephone", "commandes au telephone", "take orders", "taking orders", "take phone orders", "order taking", "phone orders", "phone order"],
    answer: SERVICE_ANSWERS["svc-ai"],
    pageLink: "aiCalls",
  },
  {
    id: "ai",
    keywords: ["ia", "ai", "intelligence artificielle", "artificial intelligence", "ia geree", "managed ai"],
    answer: SERVICE_ANSWERS["svc-ai"],
    pageLink: "aiCalls",
  },
  {
    id: "software",
    keywords: ["logiciel", "logiciels", "integration", "integrations", "pos", "caisse", "api", "application", "app", "site web", "software", "website", "custom", "sur mesure", "automatisation", "automatiser", "automation", "automate", "agent", "agents", "chatbot", "agent ia", "agents ia", "ai agent", "ai agents", "llm", "llms", "modele de langage", "modeles de langage", "language model", "chatgpt", "gpt", "conseil ia", "conseil en ia", "consultation ia", "ai consulting", "consulting", "implantation ia", "ai implementation"],
    answer: SERVICE_ANSWERS["svc-software"],
    formLink: true,
    pageLink: "custom",
  },
  {
    id: "growth",
    keywords: ["video", "videos", "clip", "clips", "tournage", "tourner", "filmer", "montage", "marketing", "reseaux sociaux", "tiktok", "reels", "shorts", "strategie", "contenu", "film", "filming", "editing", "strategy", "content", "social media", "croissance", "growth"],
    answer: SERVICE_ANSWERS["svc-growth"],
    formLink: true,
  },
  {
    id: "who",
    keywords: ["restoboom", "qui etes vous", "c est quoi restoboom", "que faites vous", "pizzeria", "casse croute", "restauration rapide", "who are you", "what do you do", "fast food", "restaurant"],
    answer: {
      fr: "RestoBoom aide les restos rapides du Québec, des pizzerias aux casse-croûtes, avec de la stratégie marketing, du tournage sur place et le montage de vidéos courtes.",
      en: "RestoBoom helps Québec fast-food restaurants, from pizzerias to casse-croûtes, with marketing strategy, on-site filming and short-form video editing.",
    },
    options: ["services", "guide"],
  },
  {
    id: "human",
    keywords: ["parler", "humain", "personne", "contact", "joindre", "rejoindre", "appel", "rencontre", "rendez vous", "courriel", "talk", "human", "person", "call", "meeting", "reach", "email"],
    answer: HUMAN_HANDOFF,
    formLink: true,
  },
  {
    id: "services",
    keywords: ["services", "service", "offre", "offres", "offrez", "what do you offer", "offer"],
    answer: SERVICES_OVERVIEW,
    options: ["svc-growth", "svc-ai", "svc-software"],
  },
  {
    id: "greeting",
    keywords: ["bonjour", "allo", "salut", "bonsoir", "hello", "hi", "hey"],
    answer: GREETING,
    options: START_OPTIONS,
  },
];

export { START_OPTIONS };
