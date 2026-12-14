import Link from "next/link";
import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import type { LOCATION_BUCKETS, WEEKLY_CALL_BUCKETS } from "@/lib/lead";

type FieldCopy = { label: string; ph: string };
type SelectCopy<K extends string> = { label: string; options: Record<K, string>; ph: string };
export type TextFieldName = "name" | "email" | "restaurant" | "phone" | "website_url" | "pilot_ordering_system";

export type FormCopy = {
  fields: Record<Exclude<TextFieldName, "phone" | "pilot_ordering_system">, FieldCopy> & {
    phone: FieldCopy & { hint: string };
    locations: SelectCopy<(typeof LOCATION_BUCKETS)[number]>;
  };
  consent: ReactNode;
  errors: { required: string; email: string; phone: string; url: string; consent: string; summary: string };
  submit: string;
  sending: string;
  success: { h: string; p: string };
  failure: { rate_limited: string; generic: string; not_configured: string };
  mailSubject: string;
  note: string;
  requiredLegend: string;
};

/** The « Appels IA » application adds two questions to the diagnostic form's fields. */
export type PilotFormCopy = FormCopy & {
  fields: FormCopy["fields"] & {
    pilot_weekly_calls: SelectCopy<(typeof WEEKLY_CALL_BUCKETS)[number]>;
    pilot_ordering_system: FieldCopy & { hint: string };
  };
};

/** All diagnostic-form strings, FR master / EN mirror. */
export const FORM_COPY: Record<Locale, FormCopy> = {
  fr: {
    fields: {
      name: { label: "Nom complet", ph: "Ex. Julie Tremblay" },
      email: { label: "Courriel", ph: "julie@votre-resto.ca" },
      restaurant: { label: "Nom du resto", ph: "Ex. Casse-croûte Chez Julie" },
      phone: { label: "Téléphone", ph: "(514) 555-0123", hint: "Facultatif — pour vous rappeler." },
      locations: { label: "Nombre d'adresses", options: { "1": "Une adresse", "2-5": "2 à 5 adresses", "6+": "6 adresses et plus" }, ph: "Choisir…" },
      website_url: { label: "Instagram, TikTok, site web ou fiche Google", ph: "https://… (facultatif)" },
    },
    consent: (
      <>
        J&apos;accepte d&apos;être contacté au sujet de ma demande. Désabonnement en tout temps.{" "}
        <Link href="/confidentialite/" className="link">Confidentialité</Link>.
      </>
    ),
    errors: {
      required: "Champ requis.",
      email: "Vérifiez l'adresse courriel.",
      phone: "Numéro à 10 chiffres, ex. (514) 555-0123.",
      url: "Lien complet, ex. https://instagram.com/votreresto",
      consent: "Votre accord est requis pour qu'on vous réponde.",
      summary: "Corrigez les champs indiqués.",
    },
    submit: "Envoyer ma demande",
    sending: "Envoi…",
    success: { h: "Merci, c'est reçu.", p: "On regarde votre resto en ligne, puis on vous écrit dans les 2 jours ouvrables pour fixer l'appel." },
    failure: {
      rate_limited: "Trop de demandes en peu de temps. Réessayez dans quelques minutes ou écrivez-nous :",
      generic: "Quelque chose n'a pas marché. Réessayez ou écrivez-nous :",
      not_configured: "Le formulaire n'est pas encore branché. Écrivez-nous directement :",
    },
    mailSubject: "Appel pour mon resto",
    note: "Vos données restent au Canada. Elles servent à répondre à votre demande, rien d'autre.",
    requiredLegend: "* champ requis",
  },
  en: {
    fields: {
      name: { label: "Full name", ph: "e.g. Julie Tremblay" },
      email: { label: "Email", ph: "julie@yourresto.ca" },
      restaurant: { label: "Restaurant name", ph: "e.g. Casse-croûte Chez Julie" },
      phone: { label: "Phone", ph: "(514) 555-0123", hint: "Optional — so we can call you back." },
      locations: { label: "Number of locations", options: { "1": "One location", "2-5": "2 to 5 locations", "6+": "6 or more" }, ph: "Choose…" },
      website_url: { label: "Instagram, TikTok, website or Google profile", ph: "https://… (optional)" },
    },
    consent: (
      <>
        I agree to be contacted about my request. Unsubscribe anytime.{" "}
        <Link href="/en/privacy/" className="link">Privacy</Link>.
      </>
    ),
    errors: {
      required: "Required field.",
      email: "Please check the email address.",
      phone: "10-digit number, e.g. (514) 555-0123.",
      url: "Full link, e.g. https://instagram.com/yourrestaurant",
      consent: "We need your consent to reply.",
      summary: "Please fix the highlighted fields.",
    },
    submit: "Send my request",
    sending: "Sending…",
    success: { h: "Thanks, it's in.", p: "We'll look at your restaurant online, then write within 2 business days to set up the call." },
    failure: {
      rate_limited: "Too many requests in a short time. Try again in a few minutes or write to us:",
      generic: "Something went wrong. Try again or write to us:",
      not_configured: "The form isn't connected yet. Write to us directly:",
    },
    mailSubject: "Call about my restaurant",
    note: "Your data stays in Canada. It's used to answer your request, nothing else.",
    requiredLegend: "* required field",
  },
};

const PILOT_FIELDS: Record<Locale, Pick<PilotFormCopy["fields"], "pilot_weekly_calls" | "pilot_ordering_system">> = {
  fr: {
    pilot_weekly_calls: {
      label: "Appels par semaine, environ",
      options: { lt100: "Moins de 100", "100-300": "100 à 300", "300-700": "300 à 700", "700+": "Plus de 700", unknown: "Je ne sais pas" },
      ph: "Choisir…",
    },
    pilot_ordering_system: { label: "Comment prenez-vous les commandes aujourd'hui ?", ph: "Ex. le nom de votre caisse, ou papier et téléphone", hint: "Votre caisse ou votre système de commande." },
  },
  en: {
    pilot_weekly_calls: {
      label: "Calls per week, roughly",
      options: { lt100: "Fewer than 100", "100-300": "100 to 300", "300-700": "300 to 700", "700+": "More than 700", unknown: "I don't know" },
      ph: "Choose…",
    },
    pilot_ordering_system: { label: "How do you take orders today?", ph: "e.g. the name of your POS, or paper and phone", hint: "Your POS or ordering system." },
  },
};

function pilotCopy(locale: Locale, overrides: Pick<FormCopy, "submit" | "success" | "mailSubject">): PilotFormCopy {
  const base = FORM_COPY[locale];
  return { ...base, ...overrides, fields: { ...base.fields, ...PILOT_FIELDS[locale] } };
}

/** « Appels IA » pilot application strings: the diagnostic form's, plus the pilot questions and its own outcome. */
export const PILOT_FORM_COPY: Record<Locale, PilotFormCopy> = {
  fr: pilotCopy("fr", {
    submit: "Envoyer ma candidature",
    success: { h: "Merci, votre candidature est reçue.", p: "On la lit et on vous écrit dans les 2 jours ouvrables. Une candidature ne garantit pas une place au pilote." },
    mailSubject: "Candidature au projet pilote Appels IA",
  }),
  en: pilotCopy("en", {
    submit: "Send my application",
    success: { h: "Thanks, your application is in.", p: "We'll read it and write back within 2 business days. Applying doesn't guarantee a pilot spot." },
    mailSubject: "Application for the AI calls pilot",
  }),
};
