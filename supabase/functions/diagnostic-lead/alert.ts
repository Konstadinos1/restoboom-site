/**
 * Email alert to the owner for each new diagnostic request, sent through Resend's HTTP API.
 *
 * Secrets: RESEND_API_KEY and LEAD_ALERT_TO (the inbox that gets the alerts) turn it on.
 * LEAD_ALERT_FROM is optional: Resend's shared sender works without a verified domain, but only
 * delivers to the address the Resend account was opened with, so LEAD_ALERT_TO must be that one.
 */

const DEFAULT_FROM = "RestoBoom <onboarding@resend.dev>";
const DEFAULT_API_URL = "https://api.resend.com/emails";
const ALERT_TIMEOUT_MS = 5_000;
const ADMIN_URL = "https://restoboom.com/admin/";
const DISPLAY_TIME_ZONE = "America/Toronto";

export type AlertLead = {
  name: string;
  email: string;
  restaurant: string;
  phone?: string | null;
  locations?: string | null;
  website_url?: string | null;
  locale?: string | null;
  source?: string | null;
  pilot_weekly_calls?: string | null;
  pilot_ordering_system?: string | null;
  created_at: string;
};

const LOCATION_LABELS: Record<string, string> = { "1": "1 adresse", "2-5": "2 à 5 adresses", "6+": "6 adresses ou plus" };
const WEEKLY_CALL_LABELS: Record<string, string> = { lt100: "Moins de 100", "100-300": "100 à 300", "300-700": "300 à 700", "700+": "Plus de 700", unknown: "Ne sait pas" };
const PILOT_SOURCE = "appels-ia-pilot";

export function isPilotApplication(lead: Pick<AlertLead, "source">): boolean {
  return lead.source === PILOT_SOURCE;
}

/** DD/MM/YYYY HH:mm, Montréal time (Quebec display convention). */
export function displayDate(iso: string): string {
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

function escapeHtml(text: string): string {
  return text.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] ?? c);
}

function alertLines(lead: AlertLead): [string, string][] {
  return [
    ["Restaurant", lead.restaurant],
    ["Nom", lead.name],
    ["Courriel", lead.email],
    ["Téléphone", lead.phone ?? "—"],
    ["Adresses", lead.locations ? (LOCATION_LABELS[lead.locations] ?? lead.locations) : "—"],
    ["Site ou fiche Google", lead.website_url ?? "—"],
    ["Langue", lead.locale === "en" ? "Anglais" : "Français"],
    ...pilotLines(lead),
    ["Reçue le", `${displayDate(lead.created_at)} (heure de Montréal)`],
  ];
}

function pilotLines(lead: AlertLead): [string, string][] {
  if (!isPilotApplication(lead)) return [];
  const calls = lead.pilot_weekly_calls ? (WEEKLY_CALL_LABELS[lead.pilot_weekly_calls] ?? lead.pilot_weekly_calls) : "—";
  return [
    ["Appels par semaine", calls],
    ["Système de commande", lead.pilot_ordering_system ?? "—"],
  ];
}

export function buildAlertEmail(lead: AlertLead, to: string, from: string): Record<string, unknown> {
  const lines = alertLines(lead);
  const pilot = isPilotApplication(lead);
  const intro = pilot ? "Nouvelle candidature au projet pilote Appels IA sur restoboom.com" : "Nouvelle demande de diagnostic sur restoboom.com";
  const text = [intro, "", ...lines.map(([k, v]) => `${k} : ${v}`), "", `Toutes les demandes : ${ADMIN_URL}`].join("\n");
  const rows = lines.map(([k, v]) => `<tr><td style="padding:4px 16px 4px 0;color:#6E5E59">${escapeHtml(k)}</td><td style="padding:4px 0">${escapeHtml(v)}</td></tr>`).join("");
  const html = `<p>${escapeHtml(intro)}</p><table>${rows}</table><p><a href="${ADMIN_URL}">Toutes les demandes</a></p>`;
  const subject = pilot ? `Pilote Appels IA : ${lead.restaurant}` : `Nouveau diagnostic : ${lead.restaurant}`;
  return { from, to: [to], reply_to: lead.email, subject: subject.slice(0, 200), text, html };
}

/** Never throws: the lead is already saved, and a failed alert must not fail the visitor's request. */
export async function sendLeadAlert(lead: AlertLead): Promise<void> {
  const apiKey = Deno.env.get("RESEND_API_KEY");
  const to = Deno.env.get("LEAD_ALERT_TO");
  if (!apiKey || !to) return;
  const from = Deno.env.get("LEAD_ALERT_FROM") || DEFAULT_FROM;
  try {
    const res = await fetch(Deno.env.get("RESEND_API_URL") || DEFAULT_API_URL, {
      method: "POST",
      headers: { authorization: `Bearer ${apiKey}`, "content-type": "application/json" },
      body: JSON.stringify(buildAlertEmail(lead, to, from)),
      signal: AbortSignal.timeout(ALERT_TIMEOUT_MS),
    });
    if (!res.ok) console.error("lead alert refused", res.status, (await res.text()).slice(0, 300));
    else await res.body?.cancel();
  } catch (err) {
    console.error("lead alert failed", err);
  }
}
