/**
 * « Appels IA » call-in demo: a number answered as Pizzéria Boom, a made-up pizzeria, plus a short sample call.
 * The number and the recordings come from env vars so the page can ship before a phone provider is chosen
 * (owner's pick, Dec 14 2026: demo on the Appels IA page). With no valid number the section says the number is
 * coming; with no recording it shows the written exchange only. The written exchange is always on the page, so the
 * audio has a text version (WCAG 1.2.1).
 */
import type { Locale } from "./i18n";
import { deepMapStrings, frenchNonBreakingSpaces } from "./content";

export type DemoPhone = { e164: string; display: string };

/** Longest demo call the assistant allows, in minutes; the provider's call limit is set to the same value. */
export const DEMO_CALL_MAX_MINUTES = 3;

const NANP_DIGITS = /^1?([2-9]\d{2})([2-9]\d{2})(\d{4})$/;

/** Reads a North American number ("+15145550100", "514-555-0100", "(514) 555-0100"); anything else gives null. */
export function parseDemoPhone(raw: string | undefined): DemoPhone | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!/^\+?[\d\s().-]+$/.test(trimmed)) return null;
  const match = NANP_DIGITS.exec(trimmed.replace(/\D/g, ""));
  if (!match) return null;
  const [, area, exchange, line] = match;
  return { e164: `+1${area}${exchange}${line}`, display: `(${area}) ${exchange}-${line}` };
}

/** A recording is a site path ("/audio/x.mp3") or an https URL; anything else (http, javascript:, relative) gives null. */
export function parseDemoAudio(raw: string | undefined): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (/^\/(?!\/)[\w./-]+\.(?:mp3|m4a|ogg|wav)$/i.test(trimmed)) return trimmed;
  try {
    const url = new URL(trimmed);
    return url.protocol === "https:" ? url.toString() : null;
  } catch {
    return null;
  }
}

/** A LiveKit Cloud agent id ("CA_9PP9wSPGPDLB"). It is public (it ends up in the page), not a key; anything else gives null. */
export function parseDemoAgent(raw: string | undefined): string | null {
  const trimmed = raw?.trim() ?? "";
  return /^CA_[A-Za-z0-9]{6,40}$/.test(trimmed) ? trimmed : null;
}

export type DemoCallConfig = { phone: DemoPhone | null; agent: string | null; audio: Record<Locale, string | null> };

/** Reads the build's env. Next inlines NEXT_PUBLIC_* at build time, so each name is written out in full. */
export function demoCallConfig(env: Record<string, string | undefined> = {
  NEXT_PUBLIC_AI_CALLS_DEMO_PHONE: process.env.NEXT_PUBLIC_AI_CALLS_DEMO_PHONE,
  NEXT_PUBLIC_AI_CALLS_DEMO_LIVEKIT_AGENT: process.env.NEXT_PUBLIC_AI_CALLS_DEMO_LIVEKIT_AGENT,
  NEXT_PUBLIC_AI_CALLS_DEMO_AUDIO_FR: process.env.NEXT_PUBLIC_AI_CALLS_DEMO_AUDIO_FR,
  NEXT_PUBLIC_AI_CALLS_DEMO_AUDIO_EN: process.env.NEXT_PUBLIC_AI_CALLS_DEMO_AUDIO_EN,
}): DemoCallConfig {
  return {
    phone: parseDemoPhone(env.NEXT_PUBLIC_AI_CALLS_DEMO_PHONE),
    agent: parseDemoAgent(env.NEXT_PUBLIC_AI_CALLS_DEMO_LIVEKIT_AGENT),
    audio: { fr: parseDemoAudio(env.NEXT_PUBLIC_AI_CALLS_DEMO_AUDIO_FR), en: parseDemoAudio(env.NEXT_PUBLIC_AI_CALLS_DEMO_AUDIO_EN) },
  };
}

export type Line = { who: "assistant" | "caller"; text: string };
type Ask = { q: string; a: string };

/** Pause before each line of the on-page mock call: a short "typing" beat plus reading time, so the whole exchange plays in about 30 s. */
export const MOCK_CALL_BEAT_MS = 1400;
export const MOCK_CALL_MS_PER_CHAR = 50;

export function mockCallDelays(lines: readonly Line[]): number[] {
  return lines.map((line, i) => (i === 0 ? MOCK_CALL_BEAT_MS : MOCK_CALL_BEAT_MS + lines[i - 1].text.length * MOCK_CALL_MS_PER_CHAR));
}

/** "0:27" for a call timer. */
export function formatCallTime(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

export type DemoCallContent = {
  h: string;
  p: string;
  /** Heading and lead when no demo number is set: there is no call to place yet, only the sample. */
  noNumber: { h: string; p: string };
  call: (display: string) => string;
  callNote: string;
  numberSoon: string;
  /** Talking to the assistant in the browser, shown when the build has a LiveKit agent. */
  talk: { h: string; p: string; button: string; note: string; loading: string; ready: string; unavailable: string; listening: string };
  listen: { h: string; caption: string; soon: string; transcript: string };
  speakers: { assistant: string; caller: string };
  lines: readonly Line[];
  mock: { title: string; status: string; idle: string; play: string; restart: string; replay: string; ended: string; askH: string; asks: readonly Ask[] };
};

const fr: DemoCallContent = {
  h: "Appelez la démo.",
  noNumber: {
    h: "Voir un exemple d'appel.",
    p: "Un appel scénarisé avec la Pizzéria Boom, une pizzeria inventée pour la démo. Regardez comment l'assistant répond, puis posez vos propres questions.",
  },
  p: "Appelez la Pizzéria Boom, une pizzeria inventée pour la démo, et posez vos questions comme un client : les heures, la livraison, le menu. L'assistant répond en français ou en anglais.",
  call: (display) => `Appeler le ${display}`,
  callNote: `Démo de RestoBoom : la Pizzéria Boom n'existe pas et aucune vraie commande n'est prise. L'appel dure ${DEMO_CALL_MAX_MINUTES}\u00a0minutes au plus.`,
  numberSoon: "Le numéro de démo arrive bientôt. En attendant, essayez l'appel démo.",
  talk: {
    h: "Parlez à la démo.",
    p: "Parlez à l'assistant de la Pizzéria Boom, une pizzeria inventée pour la démo. Demandez les heures, la livraison ou le menu, ou passez une commande fictive. L'assistant répond en français ou en anglais.",
    button: "Parler à l'assistant IA",
    note: "Démo de RestoBoom : vous parlez à un assistant IA, la Pizzéria Boom n'existe pas et aucune vraie commande n'est prise. La conversation est enregistrée par LiveKit, un service américain qui fait fonctionner la démo. Ne donnez aucun renseignement personnel.",
    loading: "On prépare la démo…",
    ready: "La démo est prête. Appuyez sur la bulle au bas de l'écran, puis permettez l'accès au micro. L'assistant peut prendre jusqu'à 20 secondes à répondre la première fois.",
    unavailable: "La démo vocale n'est pas disponible en ce moment. En attendant, essayez l'appel démo.",
    listening: "On vous écoute…",
  },
  listen: {
    h: "L'appel, pas à pas",
    caption: "Exemple d'appel avec la Pizzéria Boom, une pizzeria inventée pour la démo.",
    soon: "L'enregistrement audio arrive bientôt. En attendant, voyez l'appel ici.",
    transcript: "Lire l'échange",
  },
  speakers: { assistant: "Assistant", caller: "Client" },
  lines: [
    { who: "assistant", text: "Bonjour, Pizzéria Boom! Ici l'assistant démo de RestoBoom, la pizzeria est inventée. Comment je peux vous aider?" },
    { who: "caller", text: "Oui, allô. Vous êtes ouverts jusqu'à quelle heure à soir?" },
    { who: "assistant", text: "Ce soir, vendredi, on ferme à 23\u00a0h." },
    { who: "caller", text: "Pis vous livrez-tu à Chomedey?" },
    { who: "assistant", text: "Oui, Chomedey est dans la zone de livraison. La livraison coûte 4\u00a0$, avec un minimum de 20\u00a0$." },
    { who: "caller", text: "Parfait. Ma fille est allergique aux arachides, la toute garnie, c'est correct?" },
    { who: "assistant", text: "Pour une allergie, je vous passe quelqu'un de l'équipe : je ne confirme jamais qu'un plat est sans danger. Ici, la démo s'arrête. Dans votre resto, l'appel irait à votre équipe." },
  ],
  mock: {
    title: "Pizzéria Boom",
    status: "Appel démo",
    idle: "La Pizzéria Boom répond dès que vous appuyez sur « Voir l'appel ».",
    play: "Voir l'appel (30 s)",
    restart: "Recommencer",
    replay: "Revoir l'appel",
    ended: "Fin de l'appel démo.",
    askH: "À votre tour : posez une question",
    asks: [
      { q: "Vous êtes ouverts quand?", a: "Du dimanche au mercredi, de 11\u00a0h à 22\u00a0h. Du jeudi au samedi, de 11\u00a0h à 23\u00a0h." },
      { q: "C'est combien, une grande toute garnie?", a: "Une grande toute garnie, c'est 24,99\u00a0$ avant taxes." },
      { q: "J'aimerais commander.", a: "Dans la démo, je ne prends pas de vraie commande. Avec un vrai resto, je prendrais votre commande, je vous la relirais, puis je l'enverrais à la caisse du resto ou en cuisine." },
      { q: "Je veux parler à quelqu'un.", a: "Pas de problème. Dans votre resto, je vous passerais quelqu'un de l'équipe maintenant." },
      { q: "Can you speak English?", a: "Of course! I answer in English or French, whichever you speak. How can I help?" },
    ],
  },
};

const en: DemoCallContent = {
  h: "Call the demo.",
  noNumber: {
    h: "See a sample call.",
    p: "A scripted call with Pizzéria Boom, a pizzeria made up for the demo. Watch how the assistant answers, then ask your own questions.",
  },
  p: "Call Pizzéria Boom, a pizzeria made up for the demo, and ask what a customer would ask: the hours, delivery, the menu. The assistant answers in French or English.",
  call: (display) => `Call ${display}`,
  callNote: `A RestoBoom demo: Pizzéria Boom doesn't exist and no real order is taken. Calls last ${DEMO_CALL_MAX_MINUTES} minutes at most.`,
  numberSoon: "The demo number is coming soon. In the meantime, try the demo call.",
  talk: {
    h: "Talk to the demo.",
    p: "Talk to the assistant at Pizzéria Boom, a pizzeria made up for the demo. Ask about the hours, delivery or the menu, or place a pretend order. The assistant answers in French or English.",
    button: "Talk to the AI assistant",
    note: "A RestoBoom demo: you're talking to an AI assistant, Pizzéria Boom doesn't exist and no real order is taken. The conversation is recorded by LiveKit, a U.S. service that runs the demo. Don't share any personal information.",
    loading: "Getting the demo ready…",
    ready: "The demo is ready. Press the bubble at the bottom of the screen, then allow the microphone. The assistant can take up to 20 seconds to answer the first time.",
    unavailable: "The voice demo isn't available right now. In the meantime, try the demo call.",
    listening: "Listening…",
  },
  listen: {
    h: "The call, step by step",
    caption: "Sample call with Pizzéria Boom, a pizzeria made up for the demo.",
    soon: "The audio recording is coming soon. In the meantime, watch the call here.",
    transcript: "Read the exchange",
  },
  speakers: { assistant: "Assistant", caller: "Caller" },
  lines: [
    { who: "assistant", text: "Hi, Pizzéria Boom! This is RestoBoom's demo assistant, and the pizzeria is made up. How can I help?" },
    { who: "caller", text: "Hi. How late are you open tonight?" },
    { who: "assistant", text: "Tonight, Friday, we close at 11 p.m." },
    { who: "caller", text: "Do you deliver to Chomedey?" },
    { who: "assistant", text: "Yes, Chomedey is in the delivery area. Delivery is $4, with a $20 minimum." },
    { who: "caller", text: "Great. My daughter is allergic to peanuts. Is the all-dressed pizza OK?" },
    { who: "assistant", text: "For an allergy, I'll get someone from the team: I never confirm that a dish is safe. This is where the demo ends. In your restaurant, the call would go to your staff." },
  ],
  mock: {
    title: "Pizzéria Boom",
    status: "Demo call",
    idle: "Pizzéria Boom answers as soon as you press \u201cWatch the call.\u201d",
    play: "Watch the call (30 s)",
    restart: "Start over",
    replay: "Watch again",
    ended: "End of the demo call.",
    askH: "Your turn: ask a question",
    asks: [
      { q: "When are you open?", a: "Sunday to Wednesday, 11 a.m. to 10 p.m. Thursday to Saturday, 11 a.m. to 11 p.m." },
      { q: "How much is a large all-dressed?", a: "A large all-dressed is $24.99 before tax." },
      { q: "I'd like to order.", a: "In the demo, I don't take real orders. With a real restaurant, I'd take your order, read it back to you, then send it to the restaurant's POS or the kitchen." },
      { q: "I want to talk to someone.", a: "No problem. In your restaurant, I'd get someone from the team for you right now." },
      { q: "Vous parlez français?", a: "Oui, bien sûr! Je réponds en français ou en anglais, selon votre langue. Comment je peux vous aider?" },
    ],
  },
};

export const DEMO_CALL: Record<Locale, DemoCallContent> = {
  fr: deepMapStrings(fr, frenchNonBreakingSpaces),
  en,
};
