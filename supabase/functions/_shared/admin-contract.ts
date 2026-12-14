/**
 * What /admin and the restoboom-admin Edge Function agree on: lead statuses, the row shape the
 * list returns, and the CSV export. Pure TypeScript, shared by the browser (lib/admin) and Deno.
 */

export const LEAD_STATUSES = ["new", "contacted", "client", "not_interested"] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];

export const LEAD_STATUS_LABELS: Record<LeadStatus, string> = {
  new: "Nouveau",
  contacted: "Contacté",
  client: "Client",
  not_interested: "Pas intéressé",
};

export function isLeadStatus(value: unknown): value is LeadStatus {
  return typeof value === "string" && (LEAD_STATUSES as readonly string[]).includes(value);
}

/** Columns the admin list reads; never ip_hash. */
export const ADMIN_LEAD_COLUMNS = [
  "id",
  "created_at",
  "name",
  "email",
  "restaurant",
  "phone",
  "locations",
  "website_url",
  "locale",
  "source",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "pilot_weekly_calls",
  "pilot_ordering_system",
  "status",
  "status_updated_at",
] as const;

export type AdminLead = {
  id: string;
  created_at: string;
  name: string;
  email: string;
  restaurant: string;
  phone: string | null;
  locations: string | null;
  website_url: string | null;
  locale: string;
  source: string | null;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  pilot_weekly_calls: string | null;
  pilot_ordering_system: string | null;
  status: LeadStatus;
  status_updated_at: string | null;
};

const CSV_TIME_ZONE = "America/Toronto";
/** Spreadsheet apps run a cell that starts with one of these as a formula. */
const FORMULA_PREFIX = /^[=+\-@\t\r]/;

/** "2026-12-09 15:32" in Montréal time: sorts as text and opens cleanly in Excel. */
export function formatCsvDate(iso: string | null): string {
  if (!iso) return "";
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: CSV_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date(iso));
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return `${get("year")}-${get("month")}-${get("day")} ${get("hour")}:${get("minute")}`;
}

export function csvCell(value: string | null | undefined): string {
  const text = value ?? "";
  const safe = FORMULA_PREFIX.test(text) ? `'${text}` : text;
  return /[",\n\r]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
}

const CSV_COLUMNS: readonly { header: string; value: (lead: AdminLead) => string | null }[] = [
  { header: "Date", value: (l) => formatCsvDate(l.created_at) },
  { header: "Statut", value: (l) => LEAD_STATUS_LABELS[l.status] ?? l.status },
  { header: "Nom", value: (l) => l.name },
  { header: "Restaurant", value: (l) => l.restaurant },
  { header: "Courriel", value: (l) => l.email },
  { header: "Téléphone", value: (l) => l.phone },
  { header: "Adresses", value: (l) => l.locations },
  { header: "Site ou fiche Google", value: (l) => l.website_url },
  { header: "Langue", value: (l) => l.locale },
  { header: "Source", value: (l) => l.source },
  { header: "utm_source", value: (l) => l.utm_source },
  { header: "utm_medium", value: (l) => l.utm_medium },
  { header: "utm_campaign", value: (l) => l.utm_campaign },
  { header: "Appels par semaine (pilote)", value: (l) => l.pilot_weekly_calls },
  { header: "Système de commande (pilote)", value: (l) => l.pilot_ordering_system },
];

/** UTF-8 BOM first, so Excel shows the accents; CRLF line ends per RFC 4180. */
export function leadsToCsv(leads: readonly AdminLead[]): string {
  const header = CSV_COLUMNS.map((c) => csvCell(c.header)).join(",");
  const rows = leads.map((lead) => CSV_COLUMNS.map((c) => csvCell(c.value(lead))).join(","));
  return `﻿${[header, ...rows].join("\r\n")}\r\n`;
}
