/**
 * Home-page copy, FR master / EN mirror. Every factual claim here must map to
 * a row of the claim register in docs/copy-deck.md — no stats, no testimonials.
 */
import type { Locale } from "./i18n";
import type { PriceTier } from "./seo";

export type Block = { h: string; p: string };
export type Module = { id: string; tag: string; p: string; specs: readonly string[] };
export type Sample = { label: string; channel: string; body: string };
export type Faq = { q: string; a: string };
export type ComplianceItem = { t: string; d: string };

/** The illustrative text thread in the hero phone, in the order it plays. */
export type Thread = {
  restaurant: string;
  missed: string;
  autoText: string;
  linkLabel: string;
  optOut: string;
  sentAfter: string;
  reply: string;
  confirm: string;
  caption: string;
  label: string;
};

export type HomeContent = {
  meta: { title: string; description: string };
  hero: { h1A: string; h1B: string; sub: string; ctaPrimary: string; ctaSecondary: string; proof: readonly string[]; thread: Thread };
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
    title: "RestoBoom — Plus aucun appel manqué ne part chez le voisin",
    description:
      "Appel manqué ? Texto en 15 secondes. Avis, relances et habitués pour restaurants du Québec — en français d'abord, données au Canada, conforme LCAP et Loi 25, en CAD.",
  },
  hero: {
    h1A: "Le resto qui répond à tout.",
    h1B: "Appel manqué ? Texto en 15 secondes.",
    sub: "Pendant le rush, RestoBoom répond à chaque client par texto, en français d'abord. Votre numéro reste le même, et c'est vous qui approuvez.",
    ctaPrimary: "Obtenir mon diagnostic gratuit",
    ctaSecondary: "Voir les tarifs",
    proof: ["Hébergé au Canada", "LCAP et Loi 25 par conception", "Facturé en CAD"],
    thread: {
      restaurant: "Resto du Coin",
      missed: "Appel manqué à 12 h 15",
      autoText: "Bonjour ! Désolé d'avoir manqué votre appel. Le menu et la commande en ligne sont ici :",
      linkLabel: "Commander en ligne",
      optOut: "Répondez ARRET pour ne plus recevoir de messages.",
      sentAfter: "Envoyé 15 secondes après l'appel",
      reply: "Parfait, 2 trios pour emporter à 12 h 45 svp !",
      confirm: "C'est noté. On vous attend à 12 h 45.",
      caption: "Exemple illustratif",
      label: "Exemple de conversation par texto après un appel manqué",
    },
  },
  scene: {
    h: "12 h 15.",
    p: "Le téléphone sonne en plein rush. Personne ne peut décrocher. À 12 h 16, le client commande chez le voisin.",
    resolve: "Avec RestoBoom, il reçoit un texto en 15 secondes, avec le lien pour commander.",
  },
  platform: {
    h: "Tout ce qui répond, dans une seule boîte.",
    modules: [
      {
        id: "reception",
        tag: "Réception",
        p: "Texto en 15 secondes après un appel manqué. Textos, Messenger, Instagram, clavardage et courriel dans une seule boîte, par adresse.",
        specs: ["Se présente comme automatisée", "« ARRET » respecté à la lettre"],
      },
      {
        id: "avis",
        tag: "Avis",
        p: "Chaque client reçoit le lien Google, peu importe la note. Un avis serré ? Le gérant est alerté. Les réponses sont rédigées, vous approuvez.",
        specs: ["Aucun filtrage d'avis", "Réponses suggérées"],
      },
      {
        id: "relances",
        tag: "Relances",
        p: "Anniversaires, soupers d'équipe, habitués absents depuis 60 jours : les messages partent seuls, jamais entre 21 h et 9 h.",
        specs: ["Consentement vérifié avant chaque envoi", "Désabonnement immédiat"],
      },
      {
        id: "habitues",
        tag: "Habitués",
        p: "Une fiche par client, alimentée par votre caisse. Retrouvez vos VIP partis depuis 30 jours en une recherche.",
        specs: ["Importation CSV dès le premier jour", "Listes intelligentes"],
      },
    ],
  },
  steps: {
    h: "Trois étapes. Puis le service continue.",
    items: [
      { h: "On branche.", p: "Votre numéro reste le même. On connecte vos canaux et on importe vos clients dès le premier jour." },
      { h: "RestoBoom répond.", p: "Appel manqué pendant le rush ? Texto en 15 secondes, jour et nuit, dans la langue du client." },
      { h: "Vous approuvez.", p: "Réponses aux avis et relances restent des ébauches jusqu'à votre OK." },
    ],
  },
  samples: {
    h: "Ce que RestoBoom écrit pour vous.",
    items: [
      {
        label: "Après un appel manqué",
        channel: "Texto",
        body: "Bonsoir ! Désolé d'avoir manqué votre appel. Le menu et la commande en ligne sont ici : [lien]. Répondez ARRET pour ne plus recevoir de messages.",
      },
      {
        label: "Réponse à un avis 2 étoiles",
        channel: "Google, ébauche",
        body: "Merci d'avoir pris le temps de nous écrire, et désolé que ce soir-là n'ait pas été à la hauteur. Ce n'est pas notre standard. Passez au resto ou écrivez-moi directement. — [Prénom], gérant",
      },
      {
        label: "Client absent depuis 60 jours",
        channel: "Texto, relance",
        body: "Bonsoir [Prénom] ! Ça fait un bout. Votre table vous attend : ce samedi, le trio est de retour. [lien]",
      },
    ],
    note: "Exemples illustratifs, aucun message réel. Les ébauches partent seulement après votre approbation.",
  },
  compliance: {
    h: "Conforme par conception. Pas en petits caractères.",
    p: "Vos données et celles de vos clients restent au Canada. Aucun envoi sans consentement, et STOP ou ARRET arrête tout, tout de suite. Les droits de la Loi 25 sont des fonctions du produit.",
    items: [
      { t: "Données au Canada", d: "Hébergement canadien, flux tiers listés." },
      { t: "LCAP", d: "Consentement tracé avant chaque envoi." },
      { t: "Loi 25", d: "Accès, correction, suppression : intégrés." },
    ],
  },
  pricing: {
    h: "Trois tarifs. En dollars canadiens.",
    p: "Le prix suit vos adresses, pas vos fonctionnalités. Tout est inclus partout.",
    link: "Tous les détails des tarifs",
  },
  faq: {
    h: "Les questions qu'on nous pose.",
    items: [
      { q: "Mon numéro de téléphone change-t-il ?", a: "Non. Votre numéro reste le même. On connecte vos canaux autour." },
      { q: "L'automatisation se cache-t-elle ?", a: "Non. La réception automatisée se présente comme automatisée, d'entrée de jeu." },
      { q: "Où sont hébergées mes données ?", a: "Au Canada. Hébergement canadien, flux tiers listés." },
      { q: "Et le consentement pour les textos ?", a: "Aucun envoi sans consentement vérifié. STOP ou ARRET, et c'est immédiat. Heures de paix : 21 h à 9 h." },
      { q: "Filtrez-vous les avis Google ?", a: "Non. Chaque client reçoit le lien Google, peu importe la note." },
      { q: "Qui approuve ce qui part ?", a: "Vous. Les réponses aux avis et les relances restent des ébauches jusqu'à votre approbation." },
      { q: "Et si mon client écrit en anglais ?", a: "Le texto après appel manqué part dans la langue du client. Français d'abord, anglais quand il le faut." },
    ],
  },
  closer: {
    h: "Votre prochain appel manqué devient une conversation.",
    p: "Diagnostic gratuit de votre fiche Google, de votre menu en ligne et de vos avis. Sans engagement. On vous écrit sous 2 jours ouvrables.",
    cta: "Obtenir mon diagnostic gratuit",
  },
};

const en: HomeContent = {
  meta: {
    title: "RestoBoom — No missed call goes to the place next door",
    description:
      "Missed call? Texted back in 15 seconds. Reviews, follow-ups and regulars for Québec restaurants — French first, data in Canada, CASL and Law 25 compliant, priced in CAD.",
  },
  hero: {
    h1A: "The restaurant that answers everything.",
    h1B: "Missed call? Texted back in 15 seconds.",
    sub: "During the rush, RestoBoom texts every guest back, French first. Your number stays the same, and you approve what goes out.",
    ctaPrimary: "Get my free diagnostic",
    ctaSecondary: "See pricing",
    proof: ["Hosted in Canada", "CASL and Law 25 by design", "Priced in CAD"],
    thread: {
      restaurant: "Resto du Coin",
      missed: "Missed call at 12:15",
      autoText: "Hi! Sorry we missed your call. The menu and online ordering are here:",
      linkLabel: "Order online",
      optOut: "Reply STOP to stop receiving messages.",
      sentAfter: "Sent 15 seconds after the call",
      reply: "Perfect, 2 combos for pickup at 12:45 please!",
      confirm: "Got it. See you at 12:45.",
      caption: "Illustrative example",
      label: "Example of a text conversation after a missed call",
    },
  },
  scene: {
    h: "12:15.",
    p: "The phone rings mid-rush. Nobody can pick up. At 12:16, the guest orders from the place next door.",
    resolve: "With RestoBoom, they get a text in 15 seconds, with the link to order.",
  },
  platform: {
    h: "Everything that answers, in one inbox.",
    modules: [
      {
        id: "front-desk",
        tag: "Front desk",
        p: "A text 15 seconds after a missed call. SMS, Messenger, Instagram, web chat and email in one inbox per location.",
        specs: ["Says it's automated", "“STOP” respected to the letter"],
      },
      {
        id: "reviews",
        tag: "Reviews",
        p: "Every guest gets the Google link, whatever the rating. A tough review? The manager is alerted. Replies are drafted, you approve.",
        specs: ["No review gating", "Suggested replies"],
      },
      {
        id: "follow-ups",
        tag: "Follow-ups",
        p: "Birthdays, team dinners, regulars gone 60 days: messages send themselves, never between 9 pm and 9 am.",
        specs: ["Consent checked before every send", "Instant unsubscribe"],
      },
      {
        id: "regulars",
        tag: "Regulars",
        p: "One profile per guest, fed by your POS. Find the VIPs gone for 30 days in one search.",
        specs: ["CSV import from day one", "Smart lists"],
      },
    ],
  },
  steps: {
    h: "Three steps. Then service goes on.",
    items: [
      { h: "We plug in.", p: "Your number stays the same. We connect your channels and import your guests from day one." },
      { h: "RestoBoom answers.", p: "Missed call mid-rush? A text in 15 seconds, day and night, in the guest's language." },
      { h: "You approve.", p: "Review replies and follow-ups stay drafts until you say OK." },
    ],
  },
  samples: {
    h: "What RestoBoom writes for you.",
    items: [
      {
        label: "After a missed call",
        channel: "SMS",
        body: "Good evening! Sorry we missed your call. The menu and online ordering are here: [link]. Reply STOP to stop receiving messages.",
      },
      {
        label: "Reply to a 2-star review",
        channel: "Google, draft",
        body: "Thanks for taking the time to write, and sorry that night fell short. That's not our standard. Drop by or write to me directly. — [First name], manager",
      },
      {
        label: "Guest gone 60 days",
        channel: "SMS, follow-up",
        body: "Hi [First name]! It's been a while. Your table's waiting: this Saturday, the combo is back. [link]",
      },
    ],
    note: "Illustrative examples, no real messages. Drafts only go out after you approve them.",
  },
  compliance: {
    h: "Compliant by design. Not in the fine print.",
    p: "Your data and your guests' data stay in Canada. Nothing sends without consent, and STOP or ARRET stops everything, right away. Law 25 rights are product features.",
    items: [
      { t: "Data in Canada", d: "Canadian hosting, third-party flows listed." },
      { t: "CASL", d: "Consent logged before every send." },
      { t: "Law 25", d: "Access, correction, deletion: built in." },
    ],
  },
  pricing: {
    h: "Three plans. In Canadian dollars.",
    p: "The price follows your locations, not your features. Everything is included everywhere.",
    link: "Full pricing details",
  },
  faq: {
    h: "The questions we get asked.",
    items: [
      { q: "Does my phone number change?", a: "No. Your number stays the same. We connect your channels around it." },
      { q: "Does the automation hide?", a: "No. The automated front desk says it's automated, first thing." },
      { q: "Where is my data hosted?", a: "In Canada. Canadian hosting, third-party flows listed." },
      { q: "What about consent for texts?", a: "Nothing sends without verified consent. STOP or ARRET, and it's immediate. Quiet hours: 9 pm to 9 am." },
      { q: "Do you filter Google reviews?", a: "No. Every guest gets the Google link, whatever the rating." },
      { q: "Who approves what goes out?", a: "You do. Review replies and follow-ups stay drafts until you approve them." },
      { q: "What if my guest writes in French?", a: "The missed-call text goes out in the guest's language. French first, English when needed." },
    ],
  },
  closer: {
    h: "Your next missed call becomes a conversation.",
    p: "A free diagnostic of your Google profile, your online menu and your reviews. No commitment. We write back within 2 business days.",
    cta: "Get my free diagnostic",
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

function deepMapStrings<T>(value: T, fn: (s: string) => string): T {
  if (typeof value === "string") return fn(value) as T;
  if (Array.isArray(value)) return value.map((v) => deepMapStrings(v, fn)) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, deepMapStrings(v, fn)])) as T;
  }
  return value;
}

export const HOME: Record<Locale, HomeContent> = { fr: deepMapStrings(fr, frenchNonBreakingSpaces), en };

export const PRICE_TIERS: readonly (PriceTier & { id: string; scope: Record<Locale, string> })[] = [
  { id: "solo", name: "Solo", monthlyCad: 149, setupCad: 499, description: "One location", scope: { fr: "Une adresse", en: "One location" } },
  { id: "multi", name: "Multi", monthlyCad: 449, setupCad: 1499, description: "Up to 5 locations", scope: { fr: "Jusqu'à 5 adresses", en: "Up to 5 locations" } },
  { id: "franchise", name: "Franchise", monthlyCad: 1299, setupCad: 4999, description: "Your network, your brand", scope: { fr: "Votre réseau, votre marque", en: "Your network, your brand" } },
];

/** Quebec FR: "1 299 $" (narrow no-break space thousands, $ after). EN-CA: "$1,299". */
export function formatCad(amount: number, locale: Locale): string {
  return new Intl.NumberFormat(locale === "fr" ? "fr-CA" : "en-CA", {
    style: "currency",
    currency: "CAD",
    maximumFractionDigits: 0,
  }).format(amount);
}
