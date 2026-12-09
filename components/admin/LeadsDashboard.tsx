"use client";

import { useMemo, useState } from "react";
import { countByStatus, filterLeads, formatAdminDate, formatAdminPhone, formatLocations, STATUS_OPTIONS, type StatusFilter } from "@/lib/admin/format";
import { LEAD_STATUS_LABELS, type AdminLead, type LeadStatus } from "@/supabase/functions/_shared/admin-contract";
import { useAdminLeads } from "./useAdminLeads";

type Props = { endpoint: string; token: string; onExpired: () => void; onLogout: () => void };

const FILTERS: readonly { value: StatusFilter; label: string }[] = [{ value: "all", label: "Toutes" }, ...STATUS_OPTIONS];
const STATUS_TINT: Record<LeadStatus, string> = { new: "bg-[#FFF4D6]", contacted: "bg-[#E6ECF8]", client: "bg-[#E3F1E9]", not_interested: "bg-[#EEF0F3]" };

function StatusSelect({ lead, onChange }: { lead: AdminLead; onChange: (id: string, s: LeadStatus) => void }) {
  return (
    <select
      aria-label={`Statut de ${lead.restaurant}`}
      value={lead.status}
      onChange={(e) => onChange(lead.id, e.target.value as LeadStatus)}
      className={`rounded-lg border border-[#C9D1E3] px-2 py-2 text-[15px] font-semibold text-[#15213B] ${STATUS_TINT[lead.status]}`}
    >
      {STATUS_OPTIONS.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="py-2">
      <dt className="text-[13px] font-semibold text-[#4A5672]">{label}</dt>
      <dd className="mt-0.5 break-words text-[15px] text-[#15213B]">{children}</dd>
    </div>
  );
}

function LeadCard({ lead, onChange }: { lead: AdminLead; onChange: (id: string, s: LeadStatus) => void }) {
  return (
    <li data-testid="admin-lead" className="rounded-[20px] border border-[#DDE1E8] bg-white p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[18px] font-bold text-[#15213B]">{lead.restaurant}</p>
          <p className="text-[14px] text-[#4A5672]">Reçue le {formatAdminDate(lead.created_at)}</p>
        </div>
        <StatusSelect lead={lead} onChange={onChange} />
      </div>
      <dl className="mt-3 grid grid-cols-1 gap-x-6 sm:grid-cols-2 lg:grid-cols-4">
        <Field label="Nom">{lead.name}</Field>
        <Field label="Courriel">
          <a className="underline" href={`mailto:${lead.email}`}>{lead.email}</a>
        </Field>
        <Field label="Téléphone">{lead.phone ? <a className="underline" href={`tel:${lead.phone}`}>{formatAdminPhone(lead.phone)}</a> : "—"}</Field>
        <Field label="Adresses">{formatLocations(lead.locations)}</Field>
        <Field label="Site ou fiche Google">
          {lead.website_url ? <a className="underline" href={lead.website_url} target="_blank" rel="noopener noreferrer">{lead.website_url}</a> : "—"}
        </Field>
        <Field label="Langue">{lead.locale === "en" ? "Anglais" : "Français"}</Field>
        <Field label="Provenance">{[lead.utm_source, lead.utm_medium, lead.utm_campaign].filter(Boolean).join(" / ") || lead.source || "—"}</Field>
        <Field label="Statut modifié">{formatAdminDate(lead.status_updated_at)}</Field>
      </dl>
    </li>
  );
}

function Toolbar({ count, loading, onRefresh, onExport, onLogout }: { count: number; loading: boolean; onRefresh: () => void; onExport: () => void; onLogout: () => void }) {
  const button = "rounded-full border-2 border-[#15213B] px-4 py-2 text-[15px] font-semibold text-[#15213B] disabled:opacity-50";
  return (
    <header className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="text-[15px] font-bold text-[#D3261A]">RestoBoom</p>
        <h1 className="text-[32px] font-extrabold leading-tight tracking-tight text-[#15213B]">Demandes de diagnostic</h1>
        <p className="text-[15px] text-[#4A5672]" data-testid="admin-count">{count} demande{count > 1 ? "s" : ""} au total</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={onExport} className="rounded-full bg-[#15213B] px-4 py-2 text-[15px] font-semibold text-white">Exporter en CSV</button>
        <button type="button" onClick={onRefresh} disabled={loading} className={button}>{loading ? "Chargement…" : "Actualiser"}</button>
        <button type="button" onClick={onLogout} className={button}>Se déconnecter</button>
      </div>
    </header>
  );
}

export default function LeadsDashboard({ endpoint, token, onExpired, onLogout }: Props) {
  const { leads, loading, notice, refresh, changeStatus, exportCsv } = useAdminLeads({ endpoint, token, onExpired });
  const [filter, setFilter] = useState<StatusFilter>("all");
  const counts = useMemo(() => countByStatus(leads ?? []), [leads]);
  const shown = useMemo(() => filterLeads(leads ?? [], filter), [leads, filter]);

  return (
    <main className="min-h-screen bg-[#F5F6F8] px-5 py-8 sm:px-10">
      <div className="mx-auto max-w-[1200px]">
        <Toolbar count={counts.all} loading={loading} onRefresh={() => void refresh()} onExport={() => void exportCsv()} onLogout={onLogout} />
        <div role="group" aria-label="Filtrer par statut" className="mt-6 flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              type="button"
              aria-pressed={filter === f.value}
              onClick={() => setFilter(f.value)}
              className={`rounded-full px-4 py-2 text-[15px] font-semibold ${filter === f.value ? "bg-[#15213B] text-white" : "bg-white text-[#15213B] border border-[#C9D1E3]"}`}
            >
              {f.label} ({counts[f.value]})
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className={`mt-4 min-h-[1.5em] text-[15px] font-medium ${notice?.tone === "error" ? "text-[#B3201A]" : "text-[#1F6B43]"}`} data-testid="admin-notice">
          {notice?.text ?? ""}
        </p>
        {leads === null ? (
          <p className="mt-6 text-[16px] text-[#4A5672]">{loading ? "Chargement des demandes…" : ""}</p>
        ) : shown.length === 0 ? (
          <p className="mt-6 rounded-[20px] bg-white p-8 text-[16px] text-[#33405C]" data-testid="admin-empty">
            {filter === "all" ? "Aucune demande pour l'instant. Partagez restoboom.com/diagnostic avec vos contacts." : `Aucune demande au statut « ${LEAD_STATUS_LABELS[filter as LeadStatus]} ».`}
          </p>
        ) : (
          <ul className="mt-4 flex flex-col gap-3">
            {shown.map((lead) => (
              <LeadCard key={lead.id} lead={lead} onChange={(id, s) => void changeStatus(id, s)} />
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
