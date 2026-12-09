export const ROUTES = {
  fr: { diagnostic: "/diagnostic/", pricing: "/tarifs/" },
  en: { diagnostic: "/en/diagnostic/", pricing: "/en/pricing/" },
} as const;

export function CheckIcon({ className = "text-navy" }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={`shrink-0 ${className}`} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12l5 5L20 7" />
    </svg>
  );
}
