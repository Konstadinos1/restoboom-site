/**
 * Site copy, FR master / EN mirror. Offer and claims follow the 2027 plan (Dec 11 2026 Québec fast-food revision) and the
 * approved copy map; every claim maps to the register in docs/copy-deck.md. Plan prices and clip counts follow the
 * owner's Dec 11 2026 ask for video plans on the site; no turnaround, guarantees or testimonials.
 */
import type { Locale } from "./i18n";

export type Block = { h: string; p: string };
export type Module = { id: string; tag: string; p: string; specs: readonly string[] };
export type Sample = { label: string; channel: string; body: string };
export type Faq = { q: string; a: string };
export type ComplianceItem = { t: string; d: string };

/** The illustrative clip-approval exchange in the hero phone, in the order it plays. */
export type Thread = {
  title: string;
  chip: string;
  message: string;
  linkLabel: string;
  note: string;
  status: string;
  reply: string;
  confirm: string;
  caption: string;
  label: string;
};

export type HomeContent = {
  meta: { title: string; description: string };
  hero: { h1: string; sub: string; ctaPrimary: string; ctaSecondary: string; proof: readonly string[]; thread: Thread };
  scene: { h: string; p: string; resolve: string };
  platform: { h: string; modules: readonly Module[] };
  steps: { h: string; items: readonly Block[] };
  samples: { h: string; items: readonly Sample[]; note: string };
  compliance: { h: string; p: string; items: readonly ComplianceItem[] };
  pricing: { h: string; p: string; link: string };
  faq: { h: string; items: readonly Faq[] };
  closer: { h: string; p: string; cta: string };
};

const fr: HomeContent = {
  meta: {
    title: "RestoBoom — Vidéos courtes et stratégie pour restos rapides du Québec",
    description:
      "Stratégie marketing, tournage sur place et montage de vidéos courtes pour la restauration rapide au Québec, des pizzerias aux casse-croûtes. En français d'abord.",
  },
  hero: {
    h1: "Du contenu qui donne envie de commander.",
    sub: "Stratégie marketing, tournage sur place et montage de vidéos courtes pour la restauration rapide au Québec.",
    ctaPrimary: "Parlons de votre resto",
    ctaSecondary: "Voir les forfaits",
    proof: ["Pizzerias, casse-croûtes, restos rapides", "On filme chez vous, on monte pour vous", "Français québécois d'abord"],
    thread: {
      title: "Votre resto",
      chip: "Tournage terminé à 15 h 40",
      message: "Votre clip est monté : votre plat vedette qui sort du gril, sous-titré.",
      linkLabel: "Voir le clip",
      note: "Rien ne sort sans votre OK.",
      status: "Envoyé pour approbation",
      reply: "Parfait, on l'approuve !",
      confirm: "Noté. Il est au plan de sortie pour jeudi.",
      caption: "Exemple illustratif, pas un client réel",
      label: "Exemple d'échange pour approuver un clip",
    },
  },
  scene: {
    h: "18 h 02.",
    p: "Votre plat vedette sort de la cuisine, dans un clip de quelques secondes. Quelqu'un le regarde chez lui.",
    resolve: "À 18 h 03, il touche « Voir le menu ». Exemple illustratif : notre travail, c'est de rendre ce moment plus probable, pas de le garantir.",
  },
  platform: {
    h: "Du plan au rapport, on s'occupe de vos vidéos.",
    modules: [
      {
        id: "reception",
        tag: "Stratégie",
        p: "On définit votre public, vos plats vedettes et l'objectif, puis les accroches et la liste de plans.",
        specs: ["Un brief écrit avant chaque tournage", "Des idées tirées de chez vous : le four, le gril, le proprio"],
      },
      {
        id: "avis",
        tag: "Tournage sur place",
        p: "On vient filmer chez vous, à l'heure qui dérange le moins le service. On montre ce que vos clients ne voient pas d'habitude.",
        specs: ["Personnes filmées et musique confirmées avant", "Plage de tournage convenue d'avance"],
      },
      {
        id: "relances",
        tag: "Montage",
        p: "Des clips verticaux sous-titrés, en français québécois d'abord, prêts pour les formats courts.",
        specs: ["Vous approuvez avant la sortie", "Révisions convenues par écrit"],
      },
      {
        id: "habitues",
        tag: "Résultats",
        p: "Trois couches, jamais mélangées : la portée locale et les partages ; les clics vers le menu et les appels ; les commandes associées, quand un lien ou un code permet de les relier.",
        specs: ["Une commande associée n'est pas forcément une vente de plus", "Ce qu'on ne peut pas mesurer, on le dit"],
      },
    ],
  },
  steps: {
    h: "Trois étapes. Puis le prochain tournage.",
    items: [
      { h: "On s'entend sur la direction.", p: "Un appel pour comprendre votre resto et ce que vous voulez montrer. Vous choisissez : une fois, ou chaque mois." },
      { h: "On filme et on monte.", p: "Tournage sur place, montage vertical sous-titré. Rien ne sort sans votre OK." },
      { h: "On lit les résultats.", p: "Portée, clics et appels, commandes associées : on garde ce qui marche pour le prochain tournage." },
    ],
  },
  samples: {
    h: "Ce qui bloque, d'habitude.",
    items: [
      {
        label: "Pas le temps de planifier",
        channel: "Le proprio",
        body: "La cuisine roule de 11 h à 23 h. Le calendrier de publications, lui, attend depuis trois semaines.",
      },
      {
        label: "Des images qui ne vous ressemblent pas",
        channel: "Filmé entre deux commandes",
        body: "Une vidéo sombre au téléphone, une photo du menu sous les néons : rien ne montre le fromage qui file, la frite dorée ni ce qui vous rend différent.",
      },
      {
        label: "Des vues sans suite",
        channel: "Pas de prochain pas",
        body: "Le clip tourne, mais personne ne sait où commander : pas de lien vers le menu, pas de numéro, pas d'offre.",
      },
    ],
    note: "Situations typiques, pas des clients réels.",
  },
  compliance: {
    h: "Rien ne sort sans votre OK.",
    p: "Chaque montage vous est soumis avant sa sortie. Avant de filmer, on confirme par écrit qui apparaît à l'écran, la musique et l'usage des images. La publication, la gestion de communauté et la publicité payante ne sont pas incluses, sauf entente distincte.",
    items: [
      { t: "Votre approbation", d: "Chaque montage, avant sa sortie." },
      { t: "Droits réglés", d: "Personnes filmées, musique, usage des images : par écrit." },
      { t: "Données minimales", d: "On ne recueille que ce qu'il faut pour le rapport." },
    ],
  },
  pricing: {
    h: "Trois forfaits vidéo. Des prix clairs.",
    p: "Choisissez selon le nombre de clips qu'il vous faut chaque mois. Un seul tournage pour lancer un plat ? Il y a le forfait Lancement.",
    link: "Tous les détails des forfaits",
  },
  faq: {
    h: "Les questions qu'on nous pose.",
    items: [
      { q: "Qui filme et qui monte ?", a: "RestoBoom. On vient filmer chez vous et on fait le montage. Vous n'avez rien à tourner vous-même." },
      {
        q: "Publiez-vous pour moi ?",
        a: "Pas par défaut. Vous recevez les clips montés et un plan de sortie. La publication, la gestion de communauté et la publicité payante se discutent à part.",
      },
      { q: "Comment j'approuve le contenu ?", a: "Chaque montage vous est soumis avant sa sortie. Le nombre de révisions est écrit dans l'entente avant de commencer." },
      {
        q: "Quel forfait choisir ?",
        a: "Essentiel pour commencer avec 3 clips par mois. Croissance pour publier plus souvent, avec un calendrier de contenu. Premium pour deux tournages par mois et des versions prêtes pour la pub. Lancement, une seule fois, pour un nouveau plat, une offre ou une saison.",
      },
      {
        q: "Combien ça coûte ?",
        a: `Essentiel ${formatCad(1195, "fr")}, Croissance ${formatCad(1895, "fr")} et Premium ${formatCad(3295, "fr")} par mois. Lancement : ${formatCad(1695, "fr")}, une seule fois. Taxes en sus. Votre budget publicitaire, s'il y en a un, reste séparé de nos honoraires.`,
      },
      {
        q: "Que contient le rapport ?",
        a: "Trois couches, séparées : la portée locale et les partages ; les clics vers le menu et les appels confirmés ; les commandes associées à un lien ou à un code. Une commande associée n'est pas forcément une vente de plus, et quand on ne peut pas mesurer, on vous le dit.",
      },
      {
        q: "Garantissez-vous des vues ou des ventes ?",
        a: "Non. Personne ne peut garantir qu'un clip devienne viral ni qu'il fasse vendre. On s'engage sur la stratégie, le tournage, le montage et un rapport honnête.",
      },
    ],
  },
  closer: {
    h: "Montrons ce qui rend votre resto différent.",
    p: "Un premier appel pour parler de votre resto, de ce que vous voulez montrer et du forfait qui vous convient. Sans engagement. On vous écrit sous 2 jours ouvrables.",
    cta: "Parlons de votre resto",
  },
};

const en: HomeContent = {
  meta: {
    title: "RestoBoom — Short-form video and strategy for Québec fast-food restaurants",
    description:
      "Marketing strategy, on-site filming and short-form video editing for Québec fast food, from pizzerias to casse-croûtes. French first.",
  },
  hero: {
    h1: "Content that makes people want to order.",
    sub: "Marketing strategy and short-form videos for Québec fast-food restaurants. We plan, film on site, and edit.",
    ctaPrimary: "Let's talk about your restaurant",
    ctaSecondary: "See the packages",
    proof: ["Pizzerias, casse-croûtes, fast food", "We film at your shop and edit for you", "Québec French first"],
    thread: {
      title: "Your restaurant",
      chip: "Shoot wrapped at 3:40 pm",
      message: "Your clip is edited: your signature dish coming off the grill, captioned.",
      linkLabel: "See the clip",
      note: "Nothing goes out without your OK.",
      status: "Sent for approval",
      reply: "Looks great, approved!",
      confirm: "Noted. It's in the release plan for Thursday.",
      caption: "Illustrative example, not a real client",
      label: "Example of a clip approval exchange",
    },
  },
  scene: {
    h: "6:02 pm.",
    p: "Your signature dish comes out of the kitchen in a short clip. Someone watches it at home.",
    resolve: "At 6:03 pm, they tap “See the menu”. Illustrative example: our job is to make that moment more likely, not to guarantee it.",
  },
  platform: {
    h: "From plan to report, we handle your videos.",
    modules: [
      {
        id: "front-desk",
        tag: "Strategy",
        p: "We define your audience, your signature items and the goal, then the hooks and the shot list.",
        specs: ["A written brief before every shoot", "Ideas from your shop: the oven, the grill, the owner"],
      },
      {
        id: "reviews",
        tag: "On-site filming",
        p: "We film at your shop, at the time that least disrupts service. We show what customers don't usually see.",
        specs: ["Who's on camera and the music cleared first", "Shoot window agreed in advance"],
      },
      {
        id: "follow-ups",
        tag: "Editing",
        p: "Captioned vertical clips, Québec French first, ready for short-form formats.",
        specs: ["You approve before release", "Revisions agreed in writing"],
      },
      {
        id: "regulars",
        tag: "Results",
        p: "Three layers, never blended: local reach and shares; menu clicks and calls; matched orders, where a link or code lets us connect them.",
        specs: ["A matched order isn't necessarily an extra sale", "What we can't measure, we say so"],
      },
    ],
  },
  steps: {
    h: "Three steps. Then the next shoot.",
    items: [
      { h: "We agree on direction.", p: "A call to understand your restaurant and what you want to show. You pick: one time, or every month." },
      { h: "We film and edit.", p: "An on-site shoot, a captioned vertical edit. Nothing goes out without your OK." },
      { h: "We read the results.", p: "Reach, clicks and calls, matched orders: we keep what works for the next shoot." },
    ],
  },
  samples: {
    h: "What usually gets in the way.",
    items: [
      {
        label: "No time to plan",
        channel: "The owner",
        body: "The kitchen runs from 11 am to 11 pm. The posting calendar has been waiting for three weeks.",
      },
      {
        label: "Footage that doesn't look like you",
        channel: "Shot between two orders",
        body: "A dark phone video, a menu photo under fluorescent light: nothing shows the cheese pull, the golden fries or what makes you different.",
      },
      {
        label: "Views that go nowhere",
        channel: "No next step",
        body: "The clip gets views, but nobody knows where to order: no menu link, no number, no offer.",
      },
    ],
    note: "Typical situations, not real clients.",
  },
  compliance: {
    h: "Nothing goes out without your OK.",
    p: "Every edit is sent to you before release. Before we film, we confirm in writing who appears on camera, the music and how the footage can be used. Posting, community management and paid ads aren't included unless agreed separately.",
    items: [
      { t: "Your approval", d: "Every edit, before release." },
      { t: "Rights cleared", d: "People on camera, music, footage use: in writing." },
      { t: "Minimal data", d: "We only collect what the report needs." },
    ],
  },
  pricing: {
    h: "Three video plans. Clear prices.",
    p: "Pick by how many clips you need each month. Just one shoot to launch a dish? There's the Launch package.",
    link: "All package details",
  },
  faq: {
    h: "The questions we get asked.",
    items: [
      { q: "Who films and edits?", a: "RestoBoom. We film at your shop and do the editing. You don't have to shoot anything yourself." },
      {
        q: "Do you post for me?",
        a: "Not by default. You get the edited clips and a release plan. Posting, community management and paid ads are discussed separately.",
      },
      { q: "How do I approve the content?", a: "Every edit is sent to you before release. The number of revisions is written into the agreement before we start." },
      {
        q: "Which plan should I pick?",
        a: "Essential to start with 3 clips a month. Growth to post more often, with a content calendar. Premium for two shoots a month and ad-ready cuts. Launch, one time, for a new dish, an offer or a season.",
      },
      {
        q: "How much does it cost?",
        a: `Essential ${formatCad(1195, "en")}, Growth ${formatCad(1895, "en")} and Premium ${formatCad(3295, "en")} a month. Launch: ${formatCad(1695, "en")}, one time. Plus tax. Your ad budget, if any, stays separate from our fee.`,
      },
      {
        q: "What's in the report?",
        a: "Three separate layers: local reach and shares; menu clicks and confirmed calls; orders matched to a link or a code. A matched order isn't necessarily an extra sale, and when we can't measure something, we tell you.",
      },
      {
        q: "Do you guarantee views or sales?",
        a: "No. Nobody can guarantee a clip goes viral or sells. We commit to the strategy, the shoot, the edit and an honest report.",
      },
    ],
  },
  closer: {
    h: "Let's show what makes your restaurant different.",
    p: "A first call about your restaurant, what you want to show and which package fits. No commitment. We write back within 2 business days.",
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
    monthlyCad: 1195,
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
    monthlyCad: 1895,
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
    monthlyCad: 3295,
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
export const LAUNCH_PACKAGE = { name: { fr: "Lancement", en: "Launch" }, priceCad: 1695 } as const;

/** Québec FR: "1 195 $" (narrow no-break space thousands, $ after). EN-CA: "$1,195". */
// A function declaration (hoisted), so the FAQ above can format prices the same way as the plan cards.
export function formatCad(amount: number, locale: Locale): string {
  return new Intl.NumberFormat(locale === "fr" ? "fr-CA" : "en-CA", {
    style: "currency",
    currency: "CAD",
    maximumFractionDigits: 0,
  }).format(amount);
}
