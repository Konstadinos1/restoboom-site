"use client";

import { useCallback, useEffect, useState } from "react";
import { AdminSessionExpiredError, downloadLeadsCsv, fetchLeads, updateLeadStatus } from "@/lib/admin/api";
import type { AdminLead, LeadStatus } from "@/supabase/functions/_shared/admin-contract";

export type LeadsNotice = { tone: "ok" | "error"; text: string } | null;

type Options = { endpoint: string; token: string; onExpired: () => void };

/** Loads the leads, changes a status optimistically (rolled back on failure) and exports the CSV. */
export function useAdminLeads({ endpoint, token, onExpired }: Options) {
  const [leads, setLeads] = useState<AdminLead[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState<LeadsNotice>(null);

  const fail = useCallback(
    (err: unknown, text: string) => {
      if (err instanceof AdminSessionExpiredError) onExpired();
      else setNotice({ tone: "error", text });
    },
    [onExpired],
  );

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      setLeads(await fetchLeads(endpoint, token));
      setNotice(null);
    } catch (err) {
      fail(err, "Impossible de charger les demandes. Réessayez avec Actualiser.");
    } finally {
      setLoading(false);
    }
  }, [endpoint, token, fail]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const changeStatus = useCallback(
    async (id: string, status: LeadStatus) => {
      const before = leads;
      setLeads((rows) => rows?.map((l) => (l.id === id ? { ...l, status } : l)) ?? rows);
      try {
        const saved = await updateLeadStatus(endpoint, token, id, status);
        setLeads((rows) => rows?.map((l) => (l.id === id ? saved : l)) ?? rows);
        setNotice({ tone: "ok", text: "Statut enregistré." });
      } catch (err) {
        setLeads(before);
        fail(err, "Le statut n'a pas été enregistré. Réessayez.");
      }
    },
    [endpoint, token, leads, fail],
  );

  const exportCsv = useCallback(async () => {
    try {
      const { blob, filename } = await downloadLeadsCsv(endpoint, token);
      const url = URL.createObjectURL(blob);
      const link = Object.assign(document.createElement("a"), { href: url, download: filename });
      link.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      fail(err, "L'export CSV a échoué. Réessayez.");
    }
  }, [endpoint, token, fail]);

  return { leads, loading, notice, refresh, changeStatus, exportCsv };
}
