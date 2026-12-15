/**
 * Site copy, FR master / EN mirror. The home page sells one outcome, more orders for Québec fast-food restaurants, with
 * three services as the ways in (owner's Dec 14 2026 go-ahead): Vidéo, Appels IA and Sur mesure. Every claim maps to the
 * register in docs/copy-deck.md. No turnaround, guarantees, results or testimonials; examples are labelled as such.
 */
import type { Locale } from "./i18n";

export type ComplianceItem = { t: string; d: string };
export type Faq = { q: string; a: string };

/** The three ways in, each with its own page. `anchor` keeps old links working: the header's « Vidéo » still points to #plateforme. */
export type ServiceId = "video" | "aiCalls" | "custom";
export type ServiceBlock = {
  id: ServiceId;
  anchor: string;
  tag: string;
  h: string;
  p: string;
  priceFrom: string;
  price: string;
  priceUnit: string;
  priceNote: string;
  link: string;
};

/**
 * The hero illustration: an owner's phone with a message exchange. The owner asks for more orders,
 * RestoBoom answers with the three services as an order ticket, and the owner says OK.
 */
export type PhoneThread = {
  contact: string;
  time: string;
  greeting: string;
  ask: string;
  order: { title: string; lines: readonly { item: string; detail: string }[] };
  reply: string;
  caption: string;
  label: string;
};

/**
 * Hero slogans the owner is comparing (Dec 15 2026). Option 1 is the headline in HOME. On preview builds only
 * (NEXT_PUBLIC_NOINDEX=1), ?slogan=2 or ?slogan=3 shows another option in its place; production never reads this.
 * Remove the losing options once he picks.
 */
export const HERO_SLOGAN_OPTIONS = {
  fr: ["Plus de commandes. Zéro casse-tête.", "Plus de commandes. Pas plus d'ouvrage.", "Plus de commandes. Moins de temps au téléphone."],
  en: ["More orders. Zero headaches.", "More orders. No extra work.", "More orders. Less time on the phone."],
} as const;

export type HomeContent = {
  meta: { title: string; description: string };
  hero: { h1: string; sub: string; ctaPrimary: string; ctaSecondary: string; proof: readonly string[]; phone: PhoneThread };
  services: { h: string; p: string; items: readonly ServiceBlock[] };
  proof: {
    h: string;
    years: string;
    yearsLabel: string;
    p: string;
    honest: string;
    demo: { h: string; p: string; link: string };
  };
  trust: { h: string; p: string; items: readonly ComplianceItem[] };
  faq: { h: string; items: readonly Faq[] };
  closer: { h: string; p: string; cta: string };
};

/** Owner's prices, CAD before tax (video plans Dec 11 2026; Appels IA per location, no setup fee, Dec 14 2026). */
export const PRICE_CAD = { essentiel: 1195, croissance: 1895, premium: 3295, launch: 1695, aiCalls: 297 } as const;

/** Years the founder has spent running a fast-food floor (owner's own figure, proposal approved Dec 14 2026). */
const FOUNDER_YEARS = 30;

const fr: HomeContent = {
  meta: {
    title: "RestoBoom — Plus de commandes pour les restos rapides du Québec",
    description:
      "Vidéos courtes, réponse aux appels par IA et conseil en IA pour la restauration rapide au Québec, des pizzerias aux casse-croûtes. En français d'abord.",
  },
  hero: {
    h1: "Plus de commandes. Zéro casse-tête.",
    sub: "Des vidéos pour vous faire remarquer, un assistant qui répond au téléphone et de l'IA pour le back-office. On s'occupe du travail, sans gruger votre temps de proprio.",
    ctaPrimary: "Parlons de votre resto",
    ctaSecondary: "Voir les trois services",
    proof: ["Pizzerias, casse-croûtes, restos rapides", `${FOUNDER_YEARS} ans sur le plancher d'un resto rapide`, "Français québécois d'abord"],
    phone: {
      contact: "RestoBoom",
      time: "Aujourd'hui, 15 h 40",
      greeting: "Bonjour ! Qu'est-ce qu'on vous prépare pour le resto ?",
      ask: "Plus de commandes. Mais j'ai pas le temps de m'en occuper.",
      order: {
        title: "Votre commande",
        lines: [
          { item: "Vidéo", detail: "Se faire remarquer" },
          { item: "Appels IA", detail: "Répondre au téléphone" },
          { item: "Sur mesure", detail: "L'IA au back-office" },
        ],
      },
      reply: "Parfait, on y va !",
      caption: "Exemple illustratif. Prenez un service, deux ou les trois.",
      label: "Exemple d'échange de messages : un proprio commande les trois services de RestoBoom",
    },
  },
  services: {
    h: "Trois façons d'aller chercher plus de commandes.",
    p: "Chaque service se prend seul, avec sa page, son prix et son entente. Commencez par celui qui vous coûte le plus aujourd'hui.",
    items: [
      {
        id: "video",
        anchor: "plateforme",
        tag: "Vidéo",
        h: "Se faire remarquer.",
        p: "On planifie, on filme chez vous et on monte des clips verticaux sous-titrés, en français québécois d'abord. Rien ne sort sans votre OK.",
        priceFrom: "À partir de",
        price: formatCad(PRICE_CAD.essentiel, "fr"),
        priceUnit: "par mois, taxes en sus",
        priceNote: `Ou un seul tournage, Lancement : ${formatCad(PRICE_CAD.launch, "fr")}.`,
        link: "Voir les forfaits vidéo",
      },
      {
        id: "aiCalls",
        anchor: "appels",
        tag: "Appels IA",
        h: "Que le téléphone ne sonne plus dans le vide.",
        p: "Un assistant répond quand l'équipe ne peut pas décrocher, en français ou en anglais, et passe l'appel à votre équipe dès qu'il le faut.",
        priceFrom: "Prix",
        price: formatCad(PRICE_CAD.aiCalls, "fr"),
        priceUnit: "par mois, par adresse",
        priceNote: "Aucuns frais de mise en place. Taxes en\u00a0sus.",
        link: "Voir Appels IA",
      },
      {
        id: "custom",
        anchor: "ia-sur-mesure",
        tag: "Sur mesure",
        h: "L'IA au back-office.",
        p: "Conseil et implantation d'agents IA et de modèles de langage (LLM) pour les tâches qu'on fait encore à la main.",
        priceFrom: "Prix",
        price: "Sur soumission",
        priceUnit: "après une découverte payée",
        priceNote: "Le prix de la découverte est fixé par écrit avant de commencer.",
        link: "Voir Sur mesure",
      },
    ],
  },
  proof: {
    h: "Pensé par quelqu'un qui connaît le rush.",
    years: `${FOUNDER_YEARS} ans`,
    yearsLabel: "sur le plancher d'un resto rapide",
    p: "RestoBoom vient du plancher, pas d'une agence. Son fondateur a passé trente ans dans la restauration rapide : le rush du vendredi soir, le téléphone qui sonne quand tout le monde est au four, le temps qui manque pour le reste. Chaque service est bâti pour ce quotidien-là.",
    honest: "Pas de faux témoignages ici. Regardez plutôt un appel.",
    demo: {
      h: "Un appel de démo, en 30 secondes.",
      p: "Un appel scénarisé à une pizzéria inventée pour la démo. Ensuite, posez vos propres questions.",
      link: "Tout sur Appels IA",
    },
  },
  trust: {
    h: "Rien ne part sans votre OK.",
    p: "Peu importe le service, vous approuvez avant que ça sorte. Le prix, la durée et la résiliation sont écrits dans l'entente avant de commencer.",
    items: [
      { t: "Vidéo", d: "Chaque montage, avant sa sortie." },
      { t: "Appels IA", d: "Tout ce que l'assistant dira, avant le premier appel." },
      { t: "Sur mesure", d: "Ce qu'un agent IA dit ou fait, avant sa mise en service." },
    ],
  },
  faq: {
    h: "Les questions qu'on nous pose.",
    items: [
      {
        q: "Par où commencer ?",
        a: "Par un premier appel. On regarde ce qui vous coûte le plus aujourd'hui : être vu, répondre au téléphone ou le travail fait à la main. Ensuite, on vous propose le service qui s'y prête.",
      },
      { q: "Dois-je prendre les trois services ?", a: "Non. Chaque service se prend seul, avec sa propre entente. Vous pouvez en ajouter un autre plus tard." },
      {
        q: "Combien ça coûte ?",
        a: `Vidéo : Essentiel ${formatCad(PRICE_CAD.essentiel, "fr")}, Croissance ${formatCad(PRICE_CAD.croissance, "fr")} et Premium ${formatCad(PRICE_CAD.premium, "fr")} par mois. Lancement : ${formatCad(PRICE_CAD.launch, "fr")}, une seule fois. Appels IA : ${formatCad(PRICE_CAD.aiCalls, "fr")} par mois, par adresse, sans frais de mise en place. Sur mesure : sur soumission, après une découverte payée. Taxes en sus.`,
      },
      {
        q: "Qui fait le travail ?",
        a: "RestoBoom. On filme et on monte vos vidéos, on prépare avec vous les réponses de l'assistant et on implante les outils IA. Vous n'avez rien à tourner ni à programmer.",
      },
      { q: "Pour quels restos ?", a: "La restauration rapide au Québec : pizzerias, casse-croûtes et autres restos rapides, à une ou plusieurs adresses." },
      {
        q: "Garantissez-vous des ventes ?",
        a: "Non. Personne ne peut garantir des vues, des appels ou des commandes. On s'engage sur le travail écrit dans l'entente, et on vous dit franchement ce qui marche et ce qui ne marche pas.",
      },
    ],
  },
  closer: {
    h: "Parlons de votre resto.",
    p: "Un premier appel pour voir ce qui vous coûte des commandes aujourd'hui, et le service qui s'y prête. Sans engagement. On vous écrit sous 2 jours ouvrables.",
    cta: "Parlons de votre resto",
  },
};

const en: HomeContent = {
  meta: {
    title: "RestoBoom — More orders for Québec fast-food restaurants",
    description:
      "Short-form video, AI call answering and AI consulting for Québec fast food, from pizzerias to casse-croûtes. French first.",
  },
  hero: {
    h1: "More orders. Zero headaches.",
    sub: "Videos to get you noticed, an assistant that answers the phone, and AI for the back office. We do the work, without eating into your time as an owner.",
    ctaPrimary: "Let's talk about your restaurant",
    ctaSecondary: "See the three services",
    proof: ["Pizzerias, casse-croûtes, fast food", `${FOUNDER_YEARS} years on a fast-food floor`, "Québec French first"],
    phone: {
      contact: "RestoBoom",
      time: "Today, 3:40 pm",
      greeting: "Hi! What can we get started for your restaurant?",
      ask: "More orders. But I don't have time to deal with it.",
      order: {
        title: "Your order",
        lines: [
          { item: "Video", detail: "Get noticed" },
          { item: "AI calls", detail: "Answer the phone" },
          { item: "Custom", detail: "AI in the back office" },
        ],
      },
      reply: "Perfect, let's go!",
      caption: "Illustrative example. Take one service, two or all three.",
      label: "Example message exchange: an owner orders RestoBoom's three services",
    },
  },
  services: {
    h: "Three ways to bring in more orders.",
    p: "Each service stands on its own, with its own page, price and agreement. Start with the one that costs you the most today.",
    items: [
      {
        id: "video",
        anchor: "plateforme",
        tag: "Video",
        h: "Get noticed.",
        p: "We plan, film at your shop and edit captioned vertical clips, Québec French first. Nothing goes out without your OK.",
        priceFrom: "From",
        price: formatCad(PRICE_CAD.essentiel, "en"),
        priceUnit: "per month, plus tax",
        priceNote: `Or a single shoot, Launch: ${formatCad(PRICE_CAD.launch, "en")}.`,
        link: "See the video packages",
      },
      {
        id: "aiCalls",
        anchor: "appels",
        tag: "AI calls",
        h: "Stop letting the phone ring out.",
        p: "An assistant answers when the team can't pick up, in French or English, and hands the call to your staff as soon as it needs to.",
        priceFrom: "Price",
        price: formatCad(PRICE_CAD.aiCalls, "en"),
        priceUnit: "a month, per location",
        priceNote: "No setup fee. Plus tax.",
        link: "See AI calls",
      },
      {
        id: "custom",
        anchor: "ia-sur-mesure",
        tag: "Custom",
        h: "AI in the back office.",
        p: "Consulting and implementation of AI agents and large language models (LLMs) for the tasks still done by hand.",
        priceFrom: "Price",
        price: "Quoted",
        priceUnit: "after a paid discovery",
        priceNote: "The discovery's price is set in writing before we start.",
        link: "See Custom",
      },
    ],
  },
  proof: {
    h: "Built by someone who knows the rush.",
    years: `${FOUNDER_YEARS} years`,
    yearsLabel: "on a fast-food floor",
    p: "RestoBoom comes from the floor, not from an agency. Its founder has spent thirty years in fast food: the Friday-night rush, the phone ringing while everyone is at the oven, the time that's never there for everything else. Every service is built for that day-to-day.",
    honest: "No made-up testimonials here. Watch a call instead.",
    demo: {
      h: "A 30-second demo call.",
      p: "A scripted call to a pizzeria made up for the demo. Then ask your own questions.",
      link: "All about AI calls",
    },
  },
  trust: {
    h: "Nothing goes out without your OK.",
    p: "Whatever the service, you approve before anything goes out. The price, the term and cancellation are written into the agreement before we start.",
    items: [
      { t: "Video", d: "Every edit, before release." },
      { t: "AI calls", d: "Everything the assistant will say, before the first call." },
      { t: "Custom", d: "What an AI agent says or does, before it goes live." },
    ],
  },
  faq: {
    h: "The questions we get asked.",
    items: [
      {
        q: "Where do I start?",
        a: "With a first call. We look at what costs you the most today: being seen, answering the phone or work done by hand. Then we suggest the service that fits.",
      },
      { q: "Do I have to take all three services?", a: "No. Each service stands on its own, with its own agreement. You can add another one later." },
      {
        q: "How much does it cost?",
        a: `Video: Essential ${formatCad(PRICE_CAD.essentiel, "en")}, Growth ${formatCad(PRICE_CAD.croissance, "en")} and Premium ${formatCad(PRICE_CAD.premium, "en")} a month. Launch: ${formatCad(PRICE_CAD.launch, "en")}, one time. AI calls: ${formatCad(PRICE_CAD.aiCalls, "en")} a month, per location, no setup fee. Custom: quoted, after a paid discovery. Plus tax.`,
      },
      {
        q: "Who does the work?",
        a: "RestoBoom. We film and edit your videos, prepare the assistant's answers with you and implement the AI tools. You don't have to shoot or code anything.",
      },
      { q: "Which restaurants is it for?", a: "Québec fast food: pizzerias, casse-croûtes and other fast-food restaurants, with one location or several." },
      {
        q: "Do you guarantee sales?",
        a: "No. Nobody can guarantee views, calls or orders. We commit to the work written into the agreement, and we tell you straight what works and what doesn't.",
      },
    ],
  },
  closer: {
    h: "Let's talk about your restaurant.",
    p: "A first call to see what's costing you orders today, and which service fits. No commitment. We write back within 2 business days.",
    cta: "Let's talk about your restaurant",
  },
};

const NBSP = "\u00a0";

/**
 * French typography: the space before ? ! : ; and inside « » must never break,
 * or a lone "?" wraps onto its own line on phones.
 */
export function frenchNonBreakingSpaces(text: string): string {
  return text.replace(/ ([?!:;»])/g, `${NBSP}$1`).replace(/« /g, `«${NBSP}`);
}

export function deepMapStrings<T>(value: T, fn: (s: string) => string): T {
  if (typeof value === "string") return fn(value) as T;
  if (Array.isArray(value)) return value.map((v) => deepMapStrings(v, fn)) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, deepMapStrings(v, fn)])) as T;
  }
  return value;
}

export const HOME: Record<Locale, HomeContent> = { fr: deepMapStrings(fr, frenchNonBreakingSpaces), en };

export type PackageId = "essentiel" | "croissance" | "premium";
type Localized = Record<Locale, string>;
export type Package = { id: PackageId; name: Localized; scope: Localized; cadence: Localized; featured: boolean; monthlyCad: number };

/**
 * Three monthly video plans. Prices are the 2027 plan's floors, (direct cost + delivery hours x $60) / (1 - 50% margin),
 * rounded up to the next $95: Essentiel 8 h, Croissance 14 h, Premium 24 h of delivery a month.
 */
const RAW_PACKAGES: readonly Package[] = [
  {
    id: "essentiel",
    name: { fr: "Essentiel", en: "Essential" },
    scope: { fr: "1 tournage par mois, 3 clips sous-titrés et un bilan écrit.", en: "1 shoot a month, 3 captioned clips and a written report." },
    cadence: { fr: "par mois, taxes en sus", en: "per month, plus tax" },
    featured: false,
    monthlyCad: PRICE_CAD.essentiel,
  },
  {
    id: "croissance",
    name: { fr: "Croissance", en: "Growth" },
    scope: {
      fr: "1 tournage par mois, 6 clips, un calendrier de contenu et un appel bilan.",
      en: "1 shoot a month, 6 clips, a content calendar and a review call.",
    },
    cadence: { fr: "par mois, taxes en sus", en: "per month, plus tax" },
    featured: true,
    monthlyCad: PRICE_CAD.croissance,
  },
  {
    id: "premium",
    name: { fr: "Premium", en: "Premium" },
    scope: {
      fr: "2 tournages par mois, 12 clips, calendrier, appel bilan et versions prêtes pour la pub.",
      en: "2 shoots a month, 12 clips, calendar, review call and ad-ready cuts.",
    },
    cadence: { fr: "par mois, taxes en sus", en: "per month, plus tax" },
    featured: false,
    monthlyCad: PRICE_CAD.premium,
  },
];

const frenchOnly = (text: Localized): Localized => ({ fr: frenchNonBreakingSpaces(text.fr), en: text.en });

export const PACKAGES: readonly Package[] = RAW_PACKAGES.map((pkg) => ({
  ...pkg,
  name: frenchOnly(pkg.name),
  scope: frenchOnly(pkg.scope),
  cadence: frenchOnly(pkg.cadence),
}));

/** One shoot, no commitment: for a new item, an offer or a season. Same floor formula, 12 h of delivery. */
export const LAUNCH_PACKAGE = { name: { fr: "Lancement", en: "Launch" }, priceCad: PRICE_CAD.launch } as const;

/** Québec FR: "1 195 $" (narrow no-break space thousands, $ after). EN-CA: "$1,195". */
// A function declaration (hoisted), so the FAQ above can format prices the same way as the plan cards.
export function formatCad(amount: number, locale: Locale): string {
  return new Intl.NumberFormat(locale === "fr" ? "fr-CA" : "en-CA", {
    style: "currency",
    currency: "CAD",
    maximumFractionDigits: 0,
  }).format(amount);
}
