/**
 * The guided path: at most three questions (restaurant type, locations, goal), then one recommended next step.
 * The answers only shape the wording; nothing is stored or sent, and the form is never pre-filled or submitted.
 */
import type { Locale } from "../i18n";
import type { Bilingual } from "./facts";

export type GuideStep = "type" | "locations" | "goal";
export type GuideAnswers = { type?: string; locations?: string; goal?: string };
type Choice = { id: string; label: Bilingual };

export const GUIDE_STEPS: readonly GuideStep[] = ["type", "locations", "goal"];

export const GUIDE_QUESTIONS: Record<GuideStep, Bilingual> = {
  type: { fr: "Quel genre de resto avez-vous ?", en: "What kind of restaurant do you have?" },
  locations: { fr: "Combien d'adresses ?", en: "How many locations?" },
  goal: { fr: "Quel est votre objectif principal ?", en: "What's your main goal?" },
};

export const GUIDE_CHOICES: Record<GuideStep, readonly Choice[]> = {
  type: [
    { id: "pizzeria", label: { fr: "Pizzeria", en: "Pizzeria" } },
    { id: "casse-croute", label: { fr: "Casse-croûte", en: "Casse-croûte" } },
    { id: "fast-food", label: { fr: "Autre resto rapide", en: "Other fast food" } },
    { id: "other", label: { fr: "Autre type de resto", en: "Another kind of restaurant" } },
  ],
  locations: [
    { id: "1", label: { fr: "1", en: "1" } },
    { id: "2-5", label: { fr: "2 à 5", en: "2 to 5" } },
    { id: "6+", label: { fr: "6 et plus", en: "6 or more" } },
  ],
  goal: [
    { id: "video", label: { fr: "Plus de commandes avec des vidéos", en: "More orders with video" } },
    { id: "ai", label: { fr: "Automatiser avec l'IA", en: "Automate with AI" } },
    { id: "software", label: { fr: "Un logiciel ou une intégration", en: "Software or an integration" } },
    { id: "unsure", label: { fr: "Je ne sais pas encore", en: "Not sure yet" } },
  ],
};

const RESULT: Record<string, Bilingual> = {
  video: {
    fr: "Le volet Croissance de resto est fait pour ça : stratégie, tournage sur place et vidéos courtes, avec votre OK avant chaque sortie. Prochaine étape : le formulaire, pour un premier appel sans engagement. Les prix sont sur la page Forfaits.",
    en: "Restaurant growth is made for that: strategy, on-site filming and short-form video, with your OK before anything goes out. Next step: the form, for a first call with no commitment. Prices are on the Packages page.",
  },
  ai: {
    fr: "Ce volet est exploratoire : ce n'est pas une offre en service. Décrivez votre besoin dans le formulaire, sans engagement, et on vous dira franchement si on peut aider.",
    en: "That line is exploratory: it isn't a live offer. Describe what you need in the form, with no commitment, and we'll tell you honestly whether we can help.",
  },
  unsure: {
    fr: "Pas de souci. Commencez par le formulaire : on en parle au premier appel, sans engagement.",
    en: "No problem. Start with the form: we'll talk it through on a first call, with no commitment.",
  },
};

const MULTI_LOCATION: Bilingual = {
  fr: "Avec plusieurs adresses, on en parle ensemble au premier appel.",
  en: "With several locations, we'll go over that together on the first call.",
};

const OUTSIDE_FOCUS: Bilingual = {
  fr: "On se concentre sur la restauration rapide ; précisez votre type de resto dans le formulaire.",
  en: "We focus on fast food; tell us more about your restaurant in the form.",
};

export function isGuideChoice(step: GuideStep, id: string): boolean {
  return GUIDE_CHOICES[step].some((c) => c.id === id);
}

export function guideChoiceLabel(step: GuideStep, id: string, locale: Locale): string {
  return GUIDE_CHOICES[step].find((c) => c.id === id)?.label[locale] ?? id;
}

export function nextGuideStep(answers: GuideAnswers): GuideStep | null {
  return GUIDE_STEPS.find((step) => !answers[step]) ?? null;
}

export function guideRecommendation(answers: GuideAnswers, locale: Locale): string {
  const goal = answers.goal === "software" ? "ai" : answers.goal || "unsure";
  const parts = [RESULT[goal][locale]];
  if (answers.locations === "6+" || answers.locations === "2-5") parts.push(MULTI_LOCATION[locale]);
  if (answers.type === "other") parts.push(OUTSIDE_FOCUS[locale]);
  return parts.join(" ");
}
