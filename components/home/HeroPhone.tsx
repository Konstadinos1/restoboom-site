"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Ticket } from "@/lib/content";

/** Share of the phone that must be on screen before the order prints (at load or later). */
const START_VISIBLE_RATIO = 0.35;

function visibleRatio(el: HTMLElement): number {
  const r = el.getBoundingClientRect();
  return r.height > 0 ? Math.max(0, Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0)) / r.height : 0;
}

/**
 * On a phone the illustration sits below the fold, so the order would finish printing before anyone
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

/** Position of each line in the print order (see .thread-step in globals.css). */
const step = (n: number) => ({ "--step": n }) as CSSProperties;

/**
 * The hero's illustration: an owner's phone showing the three services as a fast-food order ticket that prints line by
 * line, once. Plain text, so screen readers and search engines get the same list as everyone else.
 */
export default function HeroPhone({ ticket }: { ticket: Ticket }) {
  const { ref, waiting } = useStartWhenSeen();
  const total = ticket.lines.length;
  return (
    <figure ref={ref} data-waiting={waiting || undefined} className="mx-auto flex w-full max-w-[380px] flex-col items-center gap-3.5 md:mx-0" aria-label={ticket.label}>
      <div className="phone">
        <div className="phone-screen">
          <p className="border-b border-line pb-2.5 text-center text-[0.9375rem] font-bold">{ticket.screenTitle}</p>
          <div className="ticket my-auto" data-testid="order-ticket">
            <div className="thread-step border-b-2 border-dashed border-line pb-3" style={step(0)}>
              <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-ketchup">{ticket.orderType}</p>
              <p className="font-display mt-1 text-[1.3125rem] font-extrabold leading-tight">{ticket.title}</p>
            </div>
            <ol className="divide-y divide-dashed divide-line">
              {ticket.lines.map((line, i) => (
                <li key={line.item} className="thread-step grid grid-cols-[2rem_minmax(0,1fr)] gap-x-2 py-3" style={step(i + 1)}>
                  <span aria-hidden="true" className="font-display text-[1.0625rem] font-extrabold text-ketchup">
                    1×
                  </span>
                  <span>
                    <span className="block font-display text-[1.0625rem] font-bold">{line.item}</span>
                    <span className="block text-[0.875rem] text-ink-soft">{line.detail}</span>
                  </span>
                </li>
              ))}
            </ol>
            <p className="thread-step flex items-baseline justify-between gap-4 border-t-2 border-ink pt-3 font-display text-[1.0625rem] font-extrabold" style={step(total + 1.4)}>
              <span>{ticket.partLabel}</span>
              <span className="text-ketchup">{ticket.partValue}</span>
            </p>
          </div>
        </div>
      </div>
      <figcaption className="text-[0.8125rem] text-muted">{ticket.caption}</figcaption>
    </figure>
  );
}
