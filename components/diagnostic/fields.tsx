import type { InputHTMLAttributes, ReactNode } from "react";
import { LOCATION_BUCKETS, WEEKLY_CALL_BUCKETS } from "@/lib/lead";
import type { FieldErrors, FieldName } from "./useLeadSubmission";
import type { FormCopy, PilotFormCopy, TextFieldName } from "./copy";

/** Label and placeholder of a text field; the pilot's own field only exists on the pilot copy. */
function textCopy(copy: FormCopy, field: TextFieldName): { label: string; ph: string } {
  const text = (copy.fields as Partial<Record<TextFieldName, { label: string; ph: string }>>)[field];
  if (!text) throw new Error(`No copy for form field "${field}"`);
  return text;
}


/** id/name/aria wiring shared by every control, so errors are announced with their field. */
export function controlProps(field: FieldName, errors: FieldErrors, hintId?: string) {
  return {
    id: `df-${field}`,
    name: field,
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `df-${field}-err` : hintId,
    // .field styles the error state from aria-invalid, so there is one source of truth for it.
    className: "field placeholder:text-muted",
  };
}

export function FieldError({ field, errors }: { field: FieldName; errors: FieldErrors }) {
  if (!errors[field]) return null;
  return (
    <p id={`df-${field}-err`} className="mt-1.5 text-[0.9375rem] font-semibold text-ember">
      {errors[field]}
    </p>
  );
}

export function FieldLabel({ field, label, required }: { field: FieldName; label: string; required: boolean }) {
  return (
    <label htmlFor={`df-${field}`} className="block font-semibold">
      {label} {required && <span aria-hidden="true" className="text-ketchup">*</span>}
    </label>
  );
}

type TextFieldProps = {
  field: TextFieldName;
  copy: FormCopy;
  errors: FieldErrors;
  required?: boolean;
  hint?: string;
} & Pick<InputHTMLAttributes<HTMLInputElement>, "type" | "autoComplete" | "inputMode">;

export function TextField({ field, copy, errors, required = false, hint, ...input }: TextFieldProps) {
  const hintId = hint ? `df-${field}-hint` : undefined;
  const text = textCopy(copy, field);
  return (
    <div>
      <FieldLabel field={field} label={text.label} required={required} />
      <input {...controlProps(field, errors, hintId)} {...input} required={required} placeholder={text.ph} />
      {errors[field] ? <FieldError field={field} errors={errors} /> : hint && <p id={hintId} className="mt-1.5 text-[0.875rem] text-muted">{hint}</p>}
    </div>
  );
}

export function LocationsField({ copy, errors, required = false }: { copy: FormCopy; errors: FieldErrors; required?: boolean }) {
  return (
    <div>
      <FieldLabel field="locations" label={copy.fields.locations.label} required={required} />
      <select {...controlProps("locations", errors)} required={required} defaultValue="">
        <option value="">{copy.fields.locations.ph}</option>
        {LOCATION_BUCKETS.map((b) => (
          <option key={b} value={b}>
            {copy.fields.locations.options[b]}
          </option>
        ))}
      </select>
      <FieldError field="locations" errors={errors} />
    </div>
  );
}

/** « Appels IA » pilot: the owner's rough weekly call count, as a bucket. */
export function WeeklyCallsField({ copy, errors }: { copy: PilotFormCopy; errors: FieldErrors }) {
  const t = copy.fields.pilot_weekly_calls;
  return (
    <div>
      <FieldLabel field="pilot_weekly_calls" label={t.label} required />
      <select {...controlProps("pilot_weekly_calls", errors)} required defaultValue="">
        <option value="">{t.ph}</option>
        {WEEKLY_CALL_BUCKETS.map((b) => (
          <option key={b} value={b}>
            {t.options[b]}
          </option>
        ))}
      </select>
      <FieldError field="pilot_weekly_calls" errors={errors} />
    </div>
  );
}

export function ConsentField({ label, errors }: { label: ReactNode; errors: FieldErrors }) {
  return (
    <div className="mt-6 flex items-start gap-3">
      <input
        id="df-consent"
        name="consent"
        type="checkbox"
        required
        aria-invalid={errors.consent ? true : undefined}
        aria-describedby={errors.consent ? "df-consent-err" : undefined}
        className="mt-1 size-5 shrink-0 accent-[var(--color-ketchup)]"
      />
      <div>
        <label htmlFor="df-consent" className="text-[0.9375rem] text-ink-soft">
          {label} <span aria-hidden="true" className="text-ketchup">*</span>
        </label>
        <FieldError field="consent" errors={errors} />
      </div>
    </div>
  );
}

/** Off-screen trap field: humans never see or focus it; bots fill it. */
export function HoneypotField() {
  return (
    <div className="hp-field" aria-hidden="true">
      <label htmlFor="df-hp">Company website</label>
      <input id="df-hp" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
    </div>
  );
}
