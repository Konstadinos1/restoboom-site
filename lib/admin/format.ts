/** Display helpers for /admin: Quebec conventions (DD/MM/YYYY, (514) 555-0123), Montréal time. */
import { LEAD_STATUSES, LEAD_STATUS_LABELS, type AdminLead, type LeadStatus } from "../../supabase/functions/_shared/admin-contract";
import { formatNanpPhone, PILOT_SOURCE } from "../../supabase/functions/_shared/lead-schema";

const DISPLAY_TIME_ZONE = "America/Toronto";
const LOCATION_LABELS: Record<string, string> = { "1": "1 adresse", "2-5": "2 à 5", "6+": "6 et plus" };

export function formatAdminDate(iso: string | null): string {
  if (!iso) return "—";
  const parts = new Intl.DateTimeFormat("fr-CA", {
    timeZone: DISPLAY_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date(iso));
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return `${get("day")}/${get("month")}/${get("year")} ${get("hour")}:${get("minute")}`;
}

export function formatAdminPhone(e164: string | null): string {
  return e164 && /^\+1\d{10}$/.test(e164) ? formatNanpPhone(e164) : (e164 ?? "—");
}

const WEEKLY_CALL_LABELS: Record<string, string> = { lt100: "Moins de 100", "100-300": "100 à 300", "300-700": "300 à 700", "700+": "Plus de 700", unknown: "Ne sait pas" };

export function formatWeeklyCalls(value: string | null): string {
  return value ? (WEEKLY_CALL_LABELS[value] ?? value) : "—";
}

/** A lead from the « Appels IA » pilot application, not the diagnostic form. */
export function isPilotLead(lead: Pick<AdminLead, "source">): boolean {
  return lead.source === PILOT_SOURCE;
}

export function formatLocations(value: string | null): string {
  return value ? (LOCATION_LABELS[value] ?? value) : "—";
}

export type StatusFilter = LeadStatus | "all";

export function countByStatus(leads: readonly AdminLead[]): Record<StatusFilter, number> {
  const counts = { all: leads.length } as Record<StatusFilter, number>;
  for (const status of LEAD_STATUSES) counts[status] = leads.filter((l) => l.status === status).length;
  return counts;
}

export function filterLeads(leads: readonly AdminLead[], filter: StatusFilter): AdminLead[] {
  return filter === "all" ? [...leads] : leads.filter((l) => l.status === filter);
}

export const STATUS_OPTIONS: readonly { value: LeadStatus; label: string }[] = LEAD_STATUSES.map((value) => ({ value, label: LEAD_STATUS_LABELS[value] }));
