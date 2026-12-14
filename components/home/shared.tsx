/** The home page section that lists the three services (the hero's second button jumps here). */
export const SERVICES_ANCHOR = "services";

export const ROUTES = {
  fr: { diagnostic: "/diagnostic/", pricing: "/tarifs/", aiCalls: "/appels-ia/", custom: "/sur-mesure/" },
  en: { diagnostic: "/en/diagnostic/", pricing: "/en/pricing/", aiCalls: "/en/ai-calls/", custom: "/en/custom/" },
} as const;

export function CheckIcon({ className = "text-ink" }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={`shrink-0 ${className}`} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12l5 5L20 7" />
    </svg>
  );
}

const HYPHENATED_WORD = /(\S+-\S+)/;

/**
 * Keeps hyphenated words such as « fast-food » or « sous-titrés » on one line: browsers otherwise break at the hyphen,
 * which leaves "fast-" alone at the end of a headline on phones.
 */
export function KeepHyphensTogether({ text }: { text: string }) {
  return (
    <>
      {text.split(HYPHENATED_WORD).map((part, i) =>
        HYPHENATED_WORD.test(part) ? (
          <span key={i} className="whitespace-nowrap">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}
