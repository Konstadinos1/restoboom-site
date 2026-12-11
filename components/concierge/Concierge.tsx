"use client";

import { useCallback, useEffect, useRef, useState, type ComponentType } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { track } from "@/lib/analytics";
import type { Locale } from "@/lib/i18n";
import { CONCIERGE_UI } from "@/lib/concierge/ui";
import { ROUTES } from "../home/shared";
import type { ConciergePanelProps } from "./ConciergePanel";

type PanelState = { kind: "idle" } | { kind: "loading" } | { kind: "ready"; Panel: ComponentType<ConciergePanelProps> } | { kind: "failed" };

/** The panel's code loads on the first click only, so the button costs the page almost nothing. */
function usePanelLoader() {
  const [panel, setPanel] = useState<PanelState>({ kind: "idle" });
  const load = useCallback(() => {
    if (panel.kind !== "idle") return;
    setPanel({ kind: "loading" });
    import("./ConciergePanel")
      .then((m) => setPanel({ kind: "ready", Panel: m.default }))
      .catch(() => setPanel({ kind: "failed" }));
  }, [panel.kind]);
  return { panel, load };
}

function ChatIcon() {
  return (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-5A8 8 0 1 1 21 12z" />
    </svg>
  );
}

/** Shown when the panel's code can't load (network, deploy mismatch): the visitor still gets the form. */
function FailedPanel({ locale, onClose }: { locale: Locale; onClose: () => void }) {
  const t = CONCIERGE_UI[locale];
  return (
    <section role="dialog" aria-modal="false" aria-label={t.title} data-testid="concierge-failed" className="concierge-panel p-5">
      <div className="flex items-start justify-between gap-4">
        <p role="alert" className="font-semibold">{t.failed}</p>
        <button type="button" onClick={onClose} className="concierge-icon-btn">
          <span aria-hidden="true">×</span>
          <span className="sr-only">{t.close}</span>
        </button>
      </div>
      <Link href={ROUTES[locale].diagnostic} className="btn btn-primary mt-4 w-full" data-track="cta_click" data-track-label="concierge_fallback">
        {t.formLink}
      </Link>
    </section>
  );
}

export default function Concierge({ locale }: { locale: Locale }) {
  const t = CONCIERGE_UI[locale];
  const [open, setOpen] = useState(false);
  const { panel, load } = usePanelLoader();
  const launcher = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open && returnFocus.current) launcher.current?.focus();
    returnFocus.current = false;
  }, [open]);

  const openPanel = () => {
    setOpen(true);
    load();
    track("concierge_open");
  };
  const close = useCallback(() => {
    returnFocus.current = true;
    setOpen(false);
  }, []);

  return (
    <>
      <button ref={launcher} type="button" hidden={open} onClick={openPanel} aria-haspopup="dialog" aria-expanded={open} aria-controls="rb-concierge" className="concierge-launcher" data-testid="concierge-launcher">
        <ChatIcon />
        {/* The accessible name starts with the visible label (WCAG 2.5.3); phones show the icon only. */}
        <span className="hidden md:inline">{t.launcher}</span>
        <span className="sr-only"> {t.launcherLabel}</span>
      </button>
      {open && panel.kind === "loading" && <p className="concierge-panel p-5" role="status">{t.loading}</p>}
      {open && panel.kind === "failed" && <FailedPanel locale={locale} onClose={close} />}
      {panel.kind === "ready" && <panel.Panel routeLocale={locale} open={open} onClose={close} />}
    </>
  );
}
