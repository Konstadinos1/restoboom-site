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

export type DemoCallConfig = { phone: DemoPhone | null; audio: Record<Locale, string | null> };

/** Reads the build's env. Next inlines NEXT_PUBLIC_* at build time, so each name is written out in full. */
export function demoCallConfig(env: Record<string, string | undefined> = {
  NEXT_PUBLIC_AI_CALLS_DEMO_PHONE: process.env.NEXT_PUBLIC_AI_CALLS_DEMO_PHONE,
  NEXT_PUBLIC_AI_CALLS_DEMO_AUDIO_FR: process.env.NEXT_PUBLIC_AI_CALLS_DEMO_AUDIO_FR,
  NEXT_PUBLIC_AI_CALLS_DEMO_AUDIO_EN: process.env.NEXT_PUBLIC_AI_CALLS_DEMO_AUDIO_EN,
}): DemoCallConfig {
  return {
    phone: parseDemoPhone(env.NEXT_PUBLIC_AI_CALLS_DEMO_PHONE),
    audio: { fr: parseDemoAudio(env.NEXT_PUBLIC_AI_CALLS_DEMO_AUDIO_FR), en: parseDemoAudio(env.NEXT_PUBLIC_AI_CALLS_DEMO_AUDIO_EN) },
  };
}

type Line = { who: "assistant" | "caller"; text: string };

export type DemoCallContent = {
  h: string;
  p: string;
  call: (display: string) => string;
  callNote: string;
  numberSoon: string;
  listen: { h: string; caption: string; soon: string; transcript: string };
  speakers: { assistant: string; caller: string };
  lines: readonly Line[];
};

const fr: DemoCallContent = {
  h: "Appelez la démo.",
  p: "Appelez la Pizzéria Boom, une pizzeria inventée pour la démo, et posez vos questions comme un client : les heures, la livraison, le menu. L'assistant répond en français ou en anglais.",
  call: (display) => `Appeler le ${display}`,
  callNote: `Démo de RestoBoom : la Pizzéria Boom n'existe pas et aucune vraie commande n'est prise. L'appel dure ${DEMO_CALL_MAX_MINUTES}\u00a0minutes au plus.`,
  numberSoon: "Le numéro de démo arrive bientôt. En attendant, lisez ou écoutez l'exemple d'appel.",
  listen: {
    h: "Un exemple d'appel",
    caption: "Exemple d'appel avec la Pizzéria Boom, une pizzeria inventée pour la démo.",
    soon: "L'enregistrement arrive bientôt. Voici l'échange en attendant.",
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
};

const en: DemoCallContent = {
  h: "Call the demo.",
  p: "Call Pizzéria Boom, a pizzeria made up for the demo, and ask what a customer would ask: the hours, delivery, the menu. The assistant answers in French or English.",
  call: (display) => `Call ${display}`,
  callNote: `A RestoBoom demo: Pizzéria Boom doesn't exist and no real order is taken. Calls last ${DEMO_CALL_MAX_MINUTES} minutes at most.`,
  numberSoon: "The demo number is coming soon. In the meantime, read or listen to the sample call.",
  listen: {
    h: "A sample call",
    caption: "Sample call with Pizzéria Boom, a pizzeria made up for the demo.",
    soon: "The recording is coming soon. Here's the exchange in the meantime.",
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
};

export const DEMO_CALL: Record<Locale, DemoCallContent> = {
  fr: deepMapStrings(fr, frenchNonBreakingSpaces),
  en,
};
