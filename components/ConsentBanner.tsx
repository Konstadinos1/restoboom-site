"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { readConsent, writeConsent } from "@/lib/analytics";
import { VISITOR_ID_KEY } from "@/lib/experiments";
import { forgetUtm, UTM_STORAGE_KEY } from "@/lib/lead";
import type { Locale } from "@/lib/i18n";

const T = {
  fr: {
    title: "Témoins et mesure d'audience",
    body: "On n'utilise aucun témoin publicitaire. Avec votre accord, on compte les visites et les clics sans vous identifier, et votre navigateur retient la version de page affichée. Sans votre accord, rien n'est mesuré ni conservé.",
    accept: "Accepter",
    decline: "Refuser",
    more: "Confidentialité",
    moreHref: "/confidentialite",
    reopen: "Gérer les témoins",
  },
  en: {
    title: "Cookies and audience measurement",
    body: "We use no advertising cookies. With your consent, we count visits and clicks without identifying you, and your browser remembers which page version you saw. Without your consent, nothing is measured or kept.",
    accept: "Accept",
    decline: "Decline",
    more: "Privacy",
    moreHref: "/en/privacy",
    reopen: "Cookie settings",
  },
} as const;

const REOPEN_EVENT = "rb:consent-open";
/** Height of the open banner, so fixed buttons (the chat launcher) move up instead of hiding under it. */
const OFFSET_VAR = "--consent-offset";

/** Open on the first visit (choice undecided) and whenever the footer control asks. */
function useConsentPrompt() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    try {
      setOpen(readConsent(window.localStorage) === "unset");
    } catch {
      // Storage blocked: nothing can be stored or measured anyway, so there is nothing to ask.
      setOpen(false);
    }
    const reopen = () => setOpen(true);
    window.addEventListener(REOPEN_EVENT, reopen);
    return () => window.removeEventListener(REOPEN_EVENT, reopen);
  }, []);
  const decide = (state: "granted" | "denied") => {
    try {
      writeConsent(window.localStorage, state);
      if (state === "denied") {
        // Withdrawing consent erases what was kept under it.
        window.localStorage.removeItem(VISITOR_ID_KEY);
        window.sessionStorage.removeItem(UTM_STORAGE_KEY);
        forgetUtm();
      }
    } catch {
      // If storage is blocked we simply never track.
    }
    setOpen(false);
  };
  return { open, decide };
}

/** Keeps --consent-offset on <html> equal to the banner's height while it is open, 0 otherwise. */
function useBottomOffset(open: boolean) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = document.documentElement;
    const el = ref.current;
    if (!open || !el) {
      root.style.setProperty(OFFSET_VAR, "0px");
      return;
    }
    const sync = () => root.style.setProperty(OFFSET_VAR, `${el.offsetHeight}px`);
    sync();
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(sync);
    observer?.observe(el);
    return () => {
      observer?.disconnect();
      root.style.setProperty(OFFSET_VAR, "0px");
    };
  }, [open]);
  return ref;
}

/**
 * Law 25: a bar at the bottom of the page on the first visit, opt-in, with Accept and Decline of equal
 * weight. Nothing is measured or stored (beyond the choice itself) until the visitor accepts.
 */
export default function ConsentBanner({ locale }: { locale: Locale }) {
  const t = T[locale];
  const { open, decide } = useConsentPrompt();
  const ref = useBottomOffset(open);
  if (!open) return null;
  return (
    <div
      ref={ref}
      role="dialog"
      aria-modal="false"
      aria-labelledby="consent-title"
      aria-describedby="consent-body"
      data-consent-banner
      className="fixed inset-x-0 bottom-0 z-50 border-t-2 border-ink bg-white shadow-[0_-18px_50px_-24px_rgb(31_20_17/0.45)]"
    >
      <div className="wrap flex flex-col gap-4 py-4 pb-[calc(1rem+env(safe-area-inset-bottom))] md:flex-row md:items-center md:justify-between md:gap-8 md:py-5">
        <div className="max-w-[46rem]">
          <p id="consent-title" className="font-semibold">
            {t.title}
          </p>
          <p id="consent-body" className="mt-1 text-[0.9375rem] text-ink-soft">
            {t.body}{" "}
            <Link href={t.moreHref} className="link">
              {t.more}
            </Link>
          </p>
        </div>
        <div className="flex shrink-0 gap-3">
          <button type="button" onClick={() => decide("granted")} className="btn btn-ink min-h-11 flex-1 px-6 py-2 text-base md:flex-none">
            {t.accept}
          </button>
          <button type="button" onClick={() => decide("denied")} className="btn btn-ink min-h-11 flex-1 px-6 py-2 text-base md:flex-none">
            {t.decline}
          </button>
        </div>
      </div>
    </div>
  );
}

/** Footer control to change the choice at any time. Always shown. */
export function ConsentReopenButton({ locale }: { locale: Locale }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(REOPEN_EVENT))} className="link">
      {T[locale].reopen}
    </button>
  );
}
