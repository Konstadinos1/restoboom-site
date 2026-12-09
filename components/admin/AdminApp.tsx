"use client";

import { useCallback, useEffect, useState } from "react";
import { ADMIN_ENDPOINT, type AdminSession } from "@/lib/admin/api";
import { clearAdminSession, loadAdminSession, saveAdminSession } from "@/lib/admin/session";
import AdminLogin from "./AdminLogin";
import LeadsDashboard from "./LeadsDashboard";

type View = { kind: "checking" } | { kind: "login"; notice: string | null } | { kind: "dashboard"; session: AdminSession };

export default function AdminApp() {
  const [view, setView] = useState<View>({ kind: "checking" });

  useEffect(() => {
    const session = loadAdminSession();
    setView(session ? { kind: "dashboard", session } : { kind: "login", notice: null });
  }, []);

  const onLogin = useCallback((session: AdminSession) => {
    saveAdminSession(session);
    setView({ kind: "dashboard", session });
  }, []);
  const onExpired = useCallback(() => {
    clearAdminSession();
    setView({ kind: "login", notice: "Session expirée. Reconnectez-vous." });
  }, []);
  const onLogout = useCallback(() => {
    clearAdminSession();
    setView({ kind: "login", notice: "Vous êtes déconnecté." });
  }, []);

  if (!ADMIN_ENDPOINT) {
    return <main className="p-10 text-[16px] text-[#15213B]">L'administration n'est pas configurée pour cette version du site.</main>;
  }
  if (view.kind === "checking") return <main className="min-h-screen bg-[#F5F6F8]" aria-busy="true" />;
  if (view.kind === "login") return <AdminLogin endpoint={ADMIN_ENDPOINT} notice={view.notice} onSuccess={onLogin} />;
  return <LeadsDashboard endpoint={ADMIN_ENDPOINT} token={view.session.token} onExpired={onExpired} onLogout={onLogout} />;
}
