import type { Locale } from "@/lib/i18n";
import { PROPOSALS, SHOW_PROPOSALS, type ProposalKey } from "@/lib/proposals";

/** A proposed term, shown only in PR previews, in a dashed box that says it isn't approved. */
export default function ProposalNote({ locale, id, className = "" }: { locale: Locale; id: ProposalKey; className?: string }) {
  if (!SHOW_PROPOSALS) return null;
  const t = PROPOSALS[locale][id];
  return (
    <aside className={`rounded-2xl border-2 border-dashed border-ketchup bg-ketchup-wash px-5 py-4 text-ink ${className}`} data-testid={`proposal-${id}`}>
      <p className="text-sm font-bold uppercase tracking-wide text-ketchup">{t.label}</p>
      <p className="mt-1.5">{t.text}</p>
    </aside>
  );
}
