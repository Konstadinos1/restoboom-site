/** Chrome around the concierge (button, panel, input). The answers themselves live in facts.ts and demos.ts. */
import type { Locale } from "../i18n";

export const CONCIERGE_UI = {
  fr: {
    launcher: "Questions ?",
    launcherLabel: "Ouvrir l'assistant RestoBoom",
    title: "Assistant RestoBoom",
    subtitle: "Réponses automatisées, à partir d'infos approuvées",
    close: "Fermer l'assistant",
    switchTo: "EN",
    switchLabel: "Continue in English",
    inputLabel: "Votre question",
    placeholder: "Écrivez votre question…",
    send: "Envoyer",
    privacy: "Cette conversation reste dans votre navigateur et n'est pas enregistrée. N'y écrivez pas vos coordonnées.",
    formLink: "Remplir le formulaire",
    you: "Vous",
    assistant: "Assistant",
    demoBadge: "Démo fictive",
    loading: "Chargement…",
    failed: "L'assistant ne répond pas pour l'instant. Le formulaire, lui, fonctionne :",
    maxLength: "280 caractères au maximum",
    logLabel: "Conversation avec l'assistant",
  },
  en: {
    launcher: "Questions?",
    launcherLabel: "Open the RestoBoom assistant",
    title: "RestoBoom assistant",
    subtitle: "Automated answers, from approved info",
    close: "Close the assistant",
    switchTo: "FR",
    switchLabel: "Continuer en français",
    inputLabel: "Your question",
    placeholder: "Type your question…",
    send: "Send",
    privacy: "This conversation stays in your browser and isn't saved. Don't type your contact details here.",
    formLink: "Fill in the form",
    you: "You",
    assistant: "Assistant",
    demoBadge: "Fictional demo",
    loading: "Loading…",
    failed: "The assistant isn't answering right now. The form still works:",
    maxLength: "280 characters max",
    logLabel: "Conversation with the assistant",
  },
} as const satisfies Record<Locale, Record<string, string>>;

export type ConciergeCopy = (typeof CONCIERGE_UI)[Locale];
