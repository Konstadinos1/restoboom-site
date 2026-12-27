/**
 * Site copy, FR master / EN mirror. The home page leads with video (owner's brief, Dec 16 2026): « On filme votre plat vedette.
 * On vérifie ce qui se vend. », a 30-day review of the orders we can trace to the offer, then the three services as the ways in:
 * Vidéo, Appels IA and Sur mesure. Every claim maps to the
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
  /** An option sold on top of the service, with a link to where its page explains it. */
  addon?: { text: string; link: string; anchor: string };
};

/**
 * The hero illustration: an owner's phone with a message exchange. RestoBoom asks which dish to feature, the owner
 * names one and asks whether the promo is worth it, RestoBoom answers with a 30-day campaign as an order ticket.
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

/**
 * Owner's prices, CAD before tax (video plans Dec 11 2026). Appels IA, preview only (owner, Dec 27 2026): C$497 a month
 * per location with order-taking and a minute limit, C$0.49 per extra minute up to the client's budget, C$495 setup for
 * new clients. The live site keeps C$297 with no setup fee until the owner says publish.
 */
export const PRICE_CAD = { essentiel: 1195, croissance: 1895, premium: 3295, launch: 1695, aiCalls: 497, aiCallsSetup: 495 } as const;

/** Appels IA minutes included per location per month, and the price of each extra minute (CAD, before tax). */
export const AI_CALLS_MINUTES = { included: 1000, includedFr: "1\u00a0000", includedEn: "1,000", extraFr: "0,49\u00a0$", extraEn: "$0.49" } as const;

/** Years the founder has spent running a fast-food floor (owner's own figure, proposal approved Dec 14 2026). */
const FOUNDER_YEARS = 30;

const fr: HomeContent = {
  meta: {
    title: "RestoBoom — Vidéos pour restos rapides, bilan à 30 jours",
    description:
      "On filme votre plat vedette, puis on vérifie ce qui se vend. Pour la restauration rapide au Québec : pizzerias, casse-croûtes. Aussi : appels IA et conseil en IA.",
  },
  hero: {
    h1: "On filme votre plat vedette. On vérifie ce qui se vend.",
    sub: "On tourne chez vous et on dirige les clients vers votre menu. Après 30 jours, on regarde ensemble les commandes qu'on peut relier à la promo et on décide si on la refait.",
    ctaPrimary: "Parlons de votre resto",
    ctaSecondary: "Voir les trois services",
    proof: ["Pizzerias, casse-croûtes, restos rapides", `${FOUNDER_YEARS} ans sur le plancher d'un resto rapide`, "Français québécois d'abord"],
    phone: {
      contact: "RestoBoom",
      time: "Aujourd'hui, 15 h 40",
      greeting: "Bonjour ! Quel plat on met en vedette ce mois-ci ?",
      ask: "Notre pizza du jeudi. Mais la promo, est-ce qu'elle vaut la peine ?",
      order: {
        title: "Votre campagne de 30 jours",
        lines: [
          { item: "Plat vedette", detail: "La pizza du jeudi" },
          { item: "Tournage chez vous", detail: "Trois vidéos sous-titrées" },
          { item: "Bilan à 30 jours", detail: "On refait la promo ou pas ?" },
        ],
      },
      reply: "Parfait, on y va !",
      caption: "Exemple illustratif. Le bilan se fait avec vos chiffres, sans promesse de ventes.",
      label: "Exemple d'échange de messages : un proprio prépare une campagne vidéo de 30 jours avec RestoBoom",
    },
  },
  services: {
    h: "Trois façons d'aller chercher plus de commandes.",
    p: "Chaque service se prend seul, avec son prix et son entente. Commencez par la vidéo, ou par les appels si le téléphone sonne dans le vide pendant le rush.",
    items: [
      {
        id: "video",
        anchor: "plateforme",
        tag: "Vidéo",
        h: "Savoir quelle promo refaire.",
        p: "Un plat, un quart, un lien de commande. On filme chez vous, vous approuvez chaque vidéo, et après 30 jours on sépare les vues, les clics et les commandes qu'on peut relier à la promo.",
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
        h: "Vendredi, 18\u00a0h. Qui répond au téléphone ?",
        p: "Quand l'équipe est au comptoir, un assistant répond en français ou en anglais, et passe l'appel à une personne pour une allergie ou une exception. On commence par une démo.",
        priceFrom: "Prix",
        price: formatCad(PRICE_CAD.aiCalls, "fr"),
        priceUnit: "par mois, par adresse",
        priceNote: `${AI_CALLS_MINUTES.includedFr} minutes incluses. Mise en place : ${formatCad(PRICE_CAD.aiCallsSetup, "fr")}, une fois. Taxes en sus.`,
        link: "Voir Appels IA",
        addon: { text: "Inclus : la prise de commandes, envoyée à votre caisse ou en cuisine, après un essai.", link: "Voir comment", anchor: "commandes" },
      },
      {
        id: "custom",
        anchor: "ia-sur-mesure",
        tag: "Sur mesure",
        h: "Quelle tâche vous prend du temps chaque semaine ?",
        p: "Conseil et implantation en IA. On examine une tâche répétitive avec la personne qui la fait, et vous recevez une recommandation écrite avant de décider quoi que ce soit.",
        priceFrom: "Prix",
        price: "Sur soumission",
        priceUnit: "pour le diagnostic payé",
        priceNote: "L'implantation est chiffrée à part, par écrit.",
        link: "Voir Sur mesure",
      },
    ],
  },
  proof: {
    h: "Pensé par quelqu'un qui connaît le rush.",
    years: `${FOUNDER_YEARS} ans`,
    yearsLabel: "sur le plancher d'un resto rapide",
    p: "RestoBoom vient du plancher, pas d'une agence. Son fondateur a passé trente ans dans la restauration rapide : le rush du vendredi soir, le téléphone qui sonne quand tout le monde est au four, le temps qui manque pour le reste. Chaque service est bâti pour ce quotidien-là.",
    honest: "Pour voir comment ça marche, regardez l'appel de démo.",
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
      { t: "Sur mesure", d: "Le prix du diagnostic, par écrit, avant de commencer." },
    ],
  },
  faq: {
    h: "Les questions qu'on nous pose.",
    items: [
      {
        q: "Par où commencer ?",
        a: "Par un premier appel. Apportez le plat que vous voulez mettre en vedette, la période à cibler et votre lien de commande. Si c'est plutôt le téléphone ou une tâche faite à la main qui vous coûte, on vous le dira.",
      },
      {
        q: "Comment savez-vous si la promo a marché ?",
        a: "Après 30 jours, on compare avec quatre semaines semblables. Le bilan sépare les vues, les clics et les commandes confirmées qu'on peut relier au lien ou au code de la promo. Quand les données ne permettent pas de conclure, on l'écrit.",
      },
      { q: "Dois-je prendre les trois services ?", a: "Non. Chaque service se prend seul, avec sa propre entente. Vous pouvez en ajouter un autre plus tard." },
      {
        q: "Combien ça coûte ?",
        a: `Vidéo : Essentiel ${formatCad(PRICE_CAD.essentiel, "fr")}, Croissance ${formatCad(PRICE_CAD.croissance, "fr")} et Premium ${formatCad(PRICE_CAD.premium, "fr")} par mois. Lancement : ${formatCad(PRICE_CAD.launch, "fr")}, une seule fois. Appels IA : ${formatCad(PRICE_CAD.aiCalls, "fr")} par mois, par adresse, avec ${AI_CALLS_MINUTES.includedFr} minutes incluses, et ${formatCad(PRICE_CAD.aiCallsSetup, "fr")} de mise en place, une fois. Prise de commandes IA : incluse, après un essai avec votre caisse. Sur mesure : un diagnostic payé sur soumission, et l'implantation chiffrée à part. Taxes en sus.`,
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
    h: "Quel plat voulez-vous mettre en vedette ?",
    p: "Pour le premier échange, préparez le nom du plat, la période à cibler et votre lien de commande. Sans engagement. On vous écrit sous 2 jours ouvrables.",
    cta: "Parlons de votre resto",
  },
};

const en: HomeContent = {
  meta: {
    title: "RestoBoom — Video for Québec fast food, with a 30-day review",
    description:
      "We film your signature dish, then check what sells. Québec fast food: pizzerias, casse-croûtes and more. Also: AI call answering and AI consulting.",
  },
  hero: {
    h1: "We film your signature dish. You see what sells.",
    sub: "We shoot at your restaurant and point customers to your menu. After 30 days, we review the orders we can trace to the offer and decide together whether to run it again.",
    ctaPrimary: "Let's talk about your restaurant",
    ctaSecondary: "See the three services",
    proof: ["Pizzerias, casse-croûtes, fast food", `${FOUNDER_YEARS} years on a fast-food floor`, "Québec French first"],
    phone: {
      contact: "RestoBoom",
      time: "Today, 3:40 pm",
      greeting: "Hi! Which dish are we featuring this month?",
      ask: "Our Thursday pizza. But is the promo worth it?",
      order: {
        title: "Your 30-day campaign",
        lines: [
          { item: "Featured dish", detail: "The Thursday pizza" },
          { item: "On-site shoot", detail: "Three captioned videos" },
          { item: "30-day review", detail: "Run it again or not?" },
        ],
      },
      reply: "Perfect, let's go!",
      caption: "Illustrative example. The review uses your numbers, with no sales promise.",
      label: "Example message exchange: an owner plans a 30-day video campaign with RestoBoom",
    },
  },
  services: {
    h: "Three ways to bring in more orders.",
    p: "Each service stands on its own, with its own price and agreement. Start with video, or with calls if the phone rings out during the rush.",
    items: [
      {
        id: "video",
        anchor: "plateforme",
        tag: "Video",
        h: "Know which promo to run again.",
        p: "One dish, one shift, one ordering link. We film at your restaurant, you approve every video, and after 30 days we separate views, clicks and the orders we can trace to the offer.",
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
        h: "Friday at 6 p.m. Who picks up the phone?",
        p: "When the team is at the counter, an assistant answers in French or English, and passes the call to a person for an allergy or an exception. We start with a demo.",
        priceFrom: "Price",
        price: formatCad(PRICE_CAD.aiCalls, "en"),
        priceUnit: "a month, per location",
        priceNote: `${AI_CALLS_MINUTES.includedEn} minutes included. Setup: ${formatCad(PRICE_CAD.aiCallsSetup, "en")}, one time. Plus tax.`,
        link: "See AI calls",
        addon: { text: "Included: order-taking, sent to your POS or the kitchen, after a test.", link: "See how", anchor: "commandes" },
      },
      {
        id: "custom",
        anchor: "ia-sur-mesure",
        tag: "Custom",
        h: "Which task takes up your time every week?",
        p: "AI consulting and implementation. We study one repetitive task with the person who does it, and you get a written recommendation before you decide anything.",
        priceFrom: "Price",
        price: "Quoted",
        priceUnit: "for the paid assessment",
        priceNote: "Implementation is quoted separately, in writing.",
        link: "See Custom",
      },
    ],
  },
  proof: {
    h: "Built by someone who knows the rush.",
    years: `${FOUNDER_YEARS} years`,
    yearsLabel: "on a fast-food floor",
    p: "RestoBoom comes from the floor, not from an agency. Its founder has spent thirty years in fast food: the Friday-night rush, the phone ringing while everyone is at the oven, the time that's never there for everything else. Every service is built for that day-to-day.",
    honest: "To see how it works, watch the demo call.",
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
      { t: "Custom", d: "The assessment's price, in writing, before we start." },
    ],
  },
  faq: {
    h: "The questions we get asked.",
    items: [
      {
        q: "Where do I start?",
        a: "With a first call. Bring the dish you want to feature, the shift you want to fill and your ordering link. If the phone or a task done by hand is what's costing you, we'll tell you.",
      },
      {
        q: "How do you know whether the promo worked?",
        a: "After 30 days, we compare with four similar weeks. The report separates views, clicks and confirmed orders we can trace to the offer's link or code. When the data can't settle it, we say so.",
      },
      { q: "Do I have to take all three services?", a: "No. Each service stands on its own, with its own agreement. You can add another one later." },
      {
        q: "How much does it cost?",
        a: `Video: Essential ${formatCad(PRICE_CAD.essentiel, "en")}, Growth ${formatCad(PRICE_CAD.croissance, "en")} and Premium ${formatCad(PRICE_CAD.premium, "en")} a month. Launch: ${formatCad(PRICE_CAD.launch, "en")}, one time. AI calls: ${formatCad(PRICE_CAD.aiCalls, "en")} a month, per location, with ${AI_CALLS_MINUTES.includedEn} minutes included, and a ${formatCad(PRICE_CAD.aiCallsSetup, "en")} one-time setup. AI order-taking: included, after a test with your POS. Custom: a paid assessment, quoted, with implementation quoted separately. Plus tax.`,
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
    h: "Which dish do you want to feature?",
    p: "For the first conversation, bring the menu item, the shift you want to fill and the link your customers use to order. No commitment. We write back within 2 business days.",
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
