import { useEffect, useRef } from "react";
import { CONTACT_EMAIL } from "@/lib/site";
import type { FormCopy } from "./copy";
import type { LeadStatus } from "./useLeadSubmission";

export function SuccessPanel({ copy }: { copy: FormCopy }) {
  const panel = useRef<HTMLDivElement>(null);
  // The panel replaces the much taller form: on a phone the sender would otherwise be left looking
  // at the footer. Centring keeps it clear of the fixed header, like the invalid-field focus does.
  useEffect(() => {
    panel.current?.scrollIntoView({ block: "center" });
  }, []);
  return (
    <div ref={panel} className="rounded-[28px] bg-ketchup p-8 text-white md:p-10" role="status" aria-live="polite" data-testid="lead-success">
      <p className="display-lg">{copy.success.h}</p>
      <p className="mt-4 text-[1.0625rem]">{copy.success.p}</p>
    </div>
  );
}

/** Live region: failure reason + a mailto fallback so a lead is never lost. */
export function StatusLine({ status, copy }: { status: LeadStatus; copy: FormCopy }) {
  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(copy.mailSubject)}`;
  const reason = status.kind === "failed" ? status.reason : null;
  const text = reason === "rate_limited" ? copy.failure.rate_limited : reason === "not_configured" ? copy.failure.not_configured : copy.failure.generic;
  return (
    <p aria-live="polite" role="status" className="mt-4 min-h-6 text-[0.9375rem]" data-testid="lead-status">
      {reason && (
        <span className="font-semibold text-ember">
          {text}{" "}
          <a href={mailto} className="link">
            {CONTACT_EMAIL}
          </a>
        </span>
      )}
    </p>
  );
}
