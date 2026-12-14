"use client";

import type { Locale } from "@/lib/i18n";
import { PILOT_FORM_COPY } from "./diagnostic/copy";
import { ConsentField, HoneypotField, LocationsField, TextField, WeeklyCallsField } from "./diagnostic/fields";
import { StatusLine, SuccessPanel } from "./diagnostic/states";
import { useLeadSubmission } from "./diagnostic/useLeadSubmission";

/**
 * The « Appels IA » pilot application. Same endpoint, queue and validation path as the diagnostic form; the three
 * pilot questions (calls a week, locations, ordering system) are required here and stored with the lead.
 */
export default function PilotForm({ locale }: { locale: Locale }) {
  const copy = PILOT_FORM_COPY[locale];
  const { status, errors, onSubmit } = useLeadSubmission(locale, "pilot");
  if (status.kind === "success") return <SuccessPanel copy={copy} />;
  const common = { copy, errors };

  return (
    <div className="rounded-[28px] border-2 border-ink p-6 md:p-10" data-testid="pilot-form">
      <form onSubmit={onSubmit} noValidate aria-describedby="df-legend">
        {Object.keys(errors).length > 0 && (
          <p className="mb-6 rounded-2xl border-2 border-ember px-4 py-3 font-semibold text-ember" role="alert">
            {copy.errors.summary}
          </p>
        )}
        <div className="grid gap-6 sm:grid-cols-2">
          <WeeklyCallsField {...common} />
          <LocationsField {...common} required />
          <div className="sm:col-span-2">
            <TextField field="pilot_ordering_system" {...common} required type="text" autoComplete="off" hint={copy.fields.pilot_ordering_system.hint} />
          </div>
          <TextField field="name" {...common} required type="text" autoComplete="name" />
          <TextField field="email" {...common} required type="email" autoComplete="email" inputMode="email" />
          <TextField field="restaurant" {...common} required type="text" autoComplete="organization" />
          <TextField field="phone" {...common} type="tel" autoComplete="tel-national" inputMode="tel" hint={copy.fields.phone.hint} />
        </div>
        <HoneypotField />
        <ConsentField label={copy.consent} errors={errors} />
        <div className="mt-8 flex flex-wrap items-center gap-5">
          <button type="submit" disabled={status.kind === "sending"} className="btn btn-primary btn-lg disabled:opacity-60" data-testid="lead-submit">
            {status.kind === "sending" ? copy.sending : copy.submit}
          </button>
          <p id="df-legend" className="text-[0.875rem] text-muted">{copy.requiredLegend}</p>
        </div>
        <StatusLine status={status} copy={copy} />
      </form>
      <p className="mt-6 border-t border-line pt-5 text-[0.9375rem] text-ink-soft">{copy.note}</p>
    </div>
  );
}
