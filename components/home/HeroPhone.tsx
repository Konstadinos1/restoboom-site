"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Thread } from "@/lib/content";

/** Share of the phone that must be on screen before the conversation starts (at load or later). */
const START_VISIBLE_RATIO = 0.35;

function visibleRatio(el: HTMLElement): number {
  const r = el.getBoundingClientRect();
  return r.height > 0 ? Math.max(0, Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0)) / r.height : 0;
}

/**
 * On a phone the illustration sits below the fold, so the conversation would finish before anyone
 * sees it. If it isn't on screen when the page wakes up, hold it until it scrolls into view.
 * Without JavaScript, or with reduced motion, it plays (or shows) exactly as the CSS says.
 */
function useStartWhenSeen() {
  const ref = useRef<HTMLElement>(null);
  const [waiting, setWaiting] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (visibleRatio(el) >= START_VISIBLE_RATIO) return;
    setWaiting(true);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setWaiting(false);
        io.disconnect();
      },
      { threshold: START_VISIBLE_RATIO },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, waiting };
}

/** Position of each line in the play order (see .thread-step in globals.css). */
const step = (n: number) => ({ "--step": n }) as CSSProperties;

/** A video camera: the chip marks the end of a shoot. Same size and colour as the icon it replaced. */
function ShootIcon() {
  return (
    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="6" width="14" height="12" rx="2" />
      <path d="M16 10.5 22 7v10l-6-3.5" />
    </svg>
  );
}

/**
 * The hero's illustration: an owner's phone as RestoBoom sends a clip for approval. The lines appear in
 * the order they happen, once; with reduced motion they are all there from the start.
 */
export default function HeroPhone({ thread }: { thread: Thread }) {
  const { ref, waiting } = useStartWhenSeen();
  return (
    <figure ref={ref} data-waiting={waiting || undefined} className="mx-auto flex w-full max-w-[380px] flex-col items-center gap-3.5 md:mx-0" aria-label={thread.label}>
      <div className="phone">
        <div className="phone-screen">
          <p className="border-b border-line pb-2.5 text-center text-[0.9375rem] font-bold">{thread.title}</p>
          <p className="thread-step flex items-center gap-1.5 self-center rounded-full border border-line bg-white px-3 py-1.5 text-[0.8125rem] text-muted" style={step(0)}>
            <span className="text-ketchup">
              <ShootIcon />
            </span>
            {thread.chip}
          </p>
          <div className="thread-step bubble bubble-in" style={step(1)}>
            <p>
              {thread.message} <span className="font-semibold underline underline-offset-2">{thread.linkLabel}</span>
            </p>
            <p className="mt-1.5 text-[0.75rem] text-muted">{thread.note}</p>
          </div>
          <p className="thread-step pl-1.5 text-[0.75rem] text-muted" style={step(1.4)}>
            {thread.status}
          </p>
          <p className="thread-step bubble bubble-out" style={step(2.6)}>
            {thread.reply}
          </p>
          <p className="thread-step bubble bubble-in" style={step(3.6)}>
            {thread.confirm}
          </p>
        </div>
      </div>
      <figcaption className="text-[0.8125rem] text-muted">{thread.caption}</figcaption>
    </figure>
  );
}
