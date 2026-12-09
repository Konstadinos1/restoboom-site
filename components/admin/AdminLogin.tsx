"use client";

import { useState, type FormEvent } from "react";
import { adminLogin, loginMessage, type AdminSession } from "@/lib/admin/api";

type Props = { endpoint: string; notice: string | null; onSuccess: (session: AdminSession) => void };

export default function AdminLogin({ endpoint, notice, onSuccess }: Props) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!password) return setError("Entrez le mot de passe.");
    setBusy(true);
    setError(null);
    const result = await adminLogin(endpoint, password);
    setBusy(false);
    if (result.ok) return onSuccess({ token: result.token, expiresAt: result.expiresAt });
    setError(loginMessage(result));
    // A refused password is never worth keeping in the field, locked or not.
    if (result.kind === "wrong_password" || result.kind === "locked") setPassword("");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F5F6F8] px-5 py-12">
      <form onSubmit={submit} noValidate className="w-full max-w-sm rounded-[24px] border-2 border-[#15213B] bg-white p-8" aria-labelledby="admin-login-title">
        <p className="text-[22px] font-extrabold tracking-tight text-[#15213B]">RestoBoom</p>
        <h1 id="admin-login-title" className="mt-1 text-[17px] font-semibold text-[#33405C]">
          Administration
        </h1>
        {notice && <p className="mt-5 rounded-xl bg-[#FFF4D6] px-4 py-3 text-[15px] text-[#15213B]">{notice}</p>}
        <label htmlFor="admin-password" className="mt-6 block text-[15px] font-semibold text-[#15213B]">
          Mot de passe
        </label>
        <input
          id="admin-password"
          type="password"
          autoComplete="current-password"
          autoFocus
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "admin-login-error" : undefined}
          className="mt-2 w-full rounded-xl border-2 border-[#C9D1E3] px-4 py-3 text-[16px] text-[#15213B] outline-none focus:border-[#15213B]"
        />
        {error && (
          <p id="admin-login-error" role="alert" data-testid="admin-login-error" className="mt-3 text-[15px] font-medium text-[#B3201A]">
            {error}
          </p>
        )}
        <button type="submit" disabled={busy} className="mt-6 w-full rounded-full bg-[#D3261A] px-6 py-3.5 text-[16px] font-bold text-white disabled:opacity-60">
          {busy ? "Connexion…" : "Se connecter"}
        </button>
      </form>
    </main>
  );
}
