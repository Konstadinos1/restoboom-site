"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { DEMO_CALL, formatCallTime, mockCallDelays, type Line } from "@/lib/demoCall";

type Phase = "static" | "idle" | "playing" | "done";

/** Pause between a question tapped by the visitor and the assistant's answer. */
const ANSWER_DELAY_MS = 700;
/** Pause after the last line before the call shows as ended. */
const END_PAUSE_MS = 1200;
const TIMER_TICK_MS = 250;

function Bubble({ line, label }: { line: Line; label: string }) {
  const mine = line.who === "caller";
  return (
    <li className={`flex ${mine ? "justify-end" : "justify-start"}`} data-who={line.who}>
      <p className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-[1rem] leading-snug ${mine ? "rounded-br-md bg-ketchup text-white" : "rounded-bl-md bg-white text-ink"}`}>
        <span className="sr-only">{label} : </span>
        {line.text}
      </p>
    </li>
  );
}

/**
 * A scripted phone call that plays on the page in about 30 seconds, then lets the visitor tap questions.
 * No AI and no network: every answer is written in lib/demoCall.ts. Before JavaScript runs (and for search engines)
 * the whole exchange is shown; with reduced motion it appears at once.
 */
export default function MockCall({ locale }: { locale: Locale }) {
  const t = DEMO_CALL[locale];
  const [phase, setPhase] = useState<Phase>("static");
  const [shown, setShown] = useState(t.lines.length);
  const [extra, setExtra] = useState<Line[]>([]);
  const [answering, setAnswering] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const timers = useRef<number[]>([]);
  const reducedMotion = useRef(false);
  const scroller = useRef<HTMLDivElement>(null);

  function clearTimers() {
    for (const id of timers.current) window.clearTimeout(id);
    timers.current = [];
  }

  useEffect(() => {
    reducedMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setShown(0);
    setPhase("idle");
    return clearTimers;
  }, []);

  function play() {
    clearTimers();
    setExtra([]);
    setAnswering(false);
    setElapsed(0);
    if (reducedMotion.current) {
      setShown(t.lines.length);
      setPhase("done");
      return;
    }
    setShown(0);
    setPhase("playing");
    const start = Date.now();
    const tick = window.setInterval(() => setElapsed(Date.now() - start), TIMER_TICK_MS);
    timers.current.push(tick);
    let at = 0;
    mockCallDelays(t.lines).forEach((delay, i) => {
      at += delay;
      timers.current.push(window.setTimeout(() => setShown(i + 1), at));
    });
    timers.current.push(
      window.setTimeout(() => {
        window.clearInterval(tick);
        setElapsed(Date.now() - start);
        setPhase("done");
      }, at + END_PAUSE_MS),
    );
  }

  function ask(q: string, a: string) {
    setExtra((lines) => [...lines, { who: "caller", text: q }]);
    // The questions sit under the call screen; bring the screen back into view so the answer isn't missed.
    scroller.current?.scrollIntoView({ block: "nearest", behavior: reducedMotion.current ? "auto" : "smooth" });
    const answer = () => {
      setExtra((lines) => [...lines, { who: "assistant", text: a }]);
      setAnswering(false);
    };
    if (reducedMotion.current) return answer();
    setAnswering(true);
    timers.current.push(window.setTimeout(answer, ANSWER_DELAY_MS));
  }

  const lines = [...t.lines.slice(0, shown), ...extra];
  const typing = (phase === "playing" && shown < t.lines.length) || answering;
  // The next speaker "types": the assistant while a tapped question waits, otherwise whoever speaks the next scripted line.
  const typingWho = answering ? "assistant" : t.lines[shown]?.who ?? "assistant";

  // Keep the newest line in view inside the fixed-height screen (the page itself never moves).
  useLayoutEffect(() => {
    const el = scroller.current;
    if (el && phase !== "static") el.scrollTop = el.scrollHeight;
  }, [lines.length, typing, phase]);

  return (
    <div className="mt-5 rounded-[24px] bg-ink p-5 text-white" data-testid="mock-call" data-phase={phase}>
      <div className="flex items-baseline justify-between gap-4 border-b border-white/20 pb-3">
        <p className="font-display text-lg font-bold">{t.mock.title}</p>
        <p className="text-[0.9375rem] text-white/80">
          {t.mock.status}
          {phase !== "static" && phase !== "idle" ? <span aria-hidden="true"> · {formatCallTime(elapsed)}</span> : null}
        </p>
      </div>
      <div
        ref={scroller}
        tabIndex={0}
        role="region"
        aria-label={t.mock.status}
        className={`mt-4 overflow-y-auto pr-1 [scrollbar-color:rgb(255_255_255/0.35)_transparent] [scrollbar-width:thin] ${phase === "static" ? "" : "h-[22rem]"}`}
        data-testid="mock-call-screen"
      >
        <ol className="space-y-3" aria-live="polite" data-testid="mock-call-lines">
          {lines.map((line, i) => (
            <Bubble key={i} line={line} label={t.speakers[line.who]} />
          ))}
        </ol>
        {phase === "idle" && lines.length === 0 ? <p className="grid h-full place-items-center text-center text-white/80">{t.mock.idle}</p> : null}
        {phase === "done" && extra.length === 0 ? <p className="mt-4 text-[0.9375rem] text-white/80">{t.mock.ended}</p> : null}
        {typing ? (
          <p aria-hidden="true" className={`mt-3 flex ${typingWho === "caller" ? "justify-end" : "justify-start"}`}>
            <span className="rounded-2xl bg-white/15 px-4 py-2 tracking-[0.3em]">•••</span>
          </p>
        ) : null}
      </div>
      {phase !== "static" ? (
        <button type="button" onClick={play} className="btn btn-primary mt-5" data-track="demo_mock_call" data-track-label={`play_${locale}`} data-testid="mock-call-play">
          {phase === "idle" ? t.mock.play : phase === "playing" ? t.mock.restart : t.mock.replay}
        </button>
      ) : null}
      {phase !== "static" ? (
        <div className="mt-6 border-t border-white/20 pt-4">
          <p className="font-semibold">{t.mock.askH}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {t.mock.asks.map((item) => (
              <button
                key={item.q}
                type="button"
                disabled={answering || phase === "playing"}
                onClick={() => ask(item.q, item.a)}
                className="btn border-2 border-white/60 text-white hover:border-white disabled:opacity-60"
                data-track="demo_mock_ask"
                data-track-label={item.q}
              >
                {item.q}
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
