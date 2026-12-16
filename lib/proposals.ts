/**
 * Terms proposed for Konsta's decision (Dec 16 2026, second opinion by email), not approved. They render only in PR
 * previews (NEXT_PUBLIC_SHOW_PROPOSALS=on), inside a box labelled as a proposal, never in a production build.
 */
import type { Locale } from "./i18n";
import { deepMapStrings, frenchNonBreakingSpaces } from "./content";

export const SHOW_PROPOSALS = process.env.NEXT_PUBLIC_SHOW_PROPOSALS === "on";

export type ProposalKey = "aiCallsMinutes" | "customFee" | "videoReview";
type Proposal = { label: string; text: string };

const fr: Record<ProposalKey, Proposal> = {
  aiCallsMinutes: {
    label: "Proposition à approuver",
    text: "500 minutes incluses par adresse et par mois, puis 0,49\u00a0$ la minute. Un avis avant d'atteindre la limite. La facturation s'arrête quand l'appel passe à l'équipe. À valider avec les coûts réels avant de publier.",
  },
  customFee: {
    label: "Proposition à approuver",
    text: "Diagnostic à prix fixe, convenu par écrit : 795\u00a0$ pour une tâche simple, jusqu'à 1\u00a0495\u00a0$ pour une tâche plus complexe. Vous recevez la carte de la tâche, les coûts estimés et une recommandation.",
  },
  videoReview: {
    label: "Proposition à approuver",
    text: "Un bilan écrit 30 jours après la première publication, dans tous les forfaits, y compris Lancement. On convient d'avance de qui publie, du lien ou du code promo et des chiffres que vous fournissez.",
  },
};

const en: Record<ProposalKey, Proposal> = {
  aiCallsMinutes: {
    label: "Proposal for approval",
    text: "500 minutes included per location per month, then $0.49 a minute. A notice before the limit. Billing stops when the call goes to your staff. To be checked against real costs before publishing.",
  },
  customFee: {
    label: "Proposal for approval",
    text: "A fixed-fee assessment agreed in writing: $795 for a simple task, up to $1,495 for a more involved one. You get a map of the task, estimated costs and a recommendation.",
  },
  videoReview: {
    label: "Proposal for approval",
    text: "A written review 30 days after the first post, in every package, including Launch. We agree up front on who posts, the link or promo code and the figures you provide.",
  },
};

export const PROPOSALS: Record<Locale, Record<ProposalKey, Proposal>> = { fr: deepMapStrings(fr, frenchNonBreakingSpaces), en };
