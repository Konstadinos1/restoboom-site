"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { DEMO_CALL } from "@/lib/demoCall";
import { canUseMicrophone, isWidgetShown, loadVoiceWidget } from "@/lib/voiceDemo";

type Phase = "idle" | "loading" | "ready" | "unavailable";

/** --color-ketchup in globals.css; the widget lives in its own shadow root and can't read it. */
const WIDGET_COLOR = "#d3261a";

function MicIcon() {
  return (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="2" width="6" height="12" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0M12 18v4" />
    </svg>
  );
}

/** What the visitor sees, and what a press on the button does. */
function useVoiceDemo(agentId: string, listeningText: string) {
  const [phase, setPhase] = useState<Phase>("idle");
  const mounted = useRef(true);
  const status = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    mounted.current = true;
    // Back on this page after a visit elsewhere on the site: the widget is still there.
    if (isWidgetShown(document)) setPhase("ready");
    return () => {
      mounted.current = false;
    };
  }, []);

  /** The button goes away once the demo is ready or down, so keyboard focus moves to the line that replaces it. */
  const finish = (result: "ready" | "unavailable") => {
    if (!mounted.current) return;
    setPhase(result);
    status.current?.focus();
  };

  const start = async () => {
    if (phase !== "idle") return;
    if (!canUseMicrophone(document, navigator)) return finish("unavailable");
    setPhase("loading");
    const shown = await loadVoiceWidget(document, { agentId, listeningText, color: WIDGET_COLOR });
    finish(shown ? "ready" : "unavailable");
  };

  return { phase, status, start };
}

/** « Parler à l'assistant IA »: loads LiveKit's voice widget on click and says what to do next, or that the demo is down. */
export default function VoiceDemo({ locale, agentId }: { locale: Locale; agentId: string }) {
  const t = DEMO_CALL[locale].talk;
  const { phase, status, start } = useVoiceDemo(agentId, t.listening);

  return (
    <div className="rounded-[28px] border-2 border-ink p-6 md:p-8" data-testid="voice-demo" data-phase={phase}>
      {(phase === "idle" || phase === "loading") && (
        <button type="button" onClick={start} aria-disabled={phase === "loading"} className="btn btn-primary btn-lg inline-flex max-w-full items-center gap-3" data-track="cta_click" data-track-label="ai_calls_demo_talk">
          <MicIcon />
          <span>{t.button}</span>
        </button>
      )}
      <p ref={status} role="status" tabIndex={-1} className={phase === "idle" ? "sr-only" : "copy mt-4 outline-none first:mt-0"}>
        {phase !== "idle" && t[phase]}
      </p>
      <p className="fine mt-4 max-w-[34em]">{t.note}</p>
    </div>
  );
}
