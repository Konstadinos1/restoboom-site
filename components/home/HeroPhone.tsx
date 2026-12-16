"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { PhoneThread } from "@/lib/content";

/** Share of the phone that must be on screen before the messages start (at load or later). */
const START_VISIBLE_RATIO = 0.35;

function visibleRatio(el: HTMLElement): number {
  const r = el.getBoundingClientRect();
  return r.height > 0 ? Math.max(0, Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0)) / r.height : 0;
}

/**
 * On a phone the illustration sits below the fold, so the messages would all be in before anyone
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

/** Position of each message in the play order (see .thread-step in globals.css). */
const step = (n: number) => ({ "--step": n }) as CSSProperties;

/**
 * The hero's illustration: an owner's phone with a short message exchange. RestoBoom asks which dish to feature,
 * the owner names one and asks whether the promo is worth it, RestoBoom answers with a 30-day campaign as an order
 * ticket, and the owner says OK. The messages arrive
 * once, in order; with reduced motion they are all there from the start. Plain text, so screen readers and
 * search engines get the same list as everyone else.
 */
export default function HeroPhone({ phone }: { phone: PhoneThread }) {
  const { ref, waiting } = useStartWhenSeen();
  return (
    <figure ref={ref} data-waiting={waiting || undefined} className="mx-auto flex w-full max-w-[380px] flex-col items-center gap-3.5 md:mx-0" aria-label={phone.label}>
      <div className="phone">
        <div className="phone-screen">
          <p className="border-b border-line pb-2.5 text-center text-[0.9375rem] font-bold">{phone.contact}</p>
          <p className="thread-step self-center text-[0.75rem] text-muted" style={step(0)}>
            {phone.time}
          </p>
          <p className="thread-step bubble bubble-in" style={step(0.6)}>
            {phone.greeting}
          </p>
          <p className="thread-step bubble bubble-out" style={step(1.8)}>
            {phone.ask}
          </p>
          <div className="thread-step ticket" data-testid="order-ticket" style={step(3.2)}>
            <p className="font-display border-b-2 border-dashed border-line pb-2 text-[1.0625rem] font-extrabold leading-tight">{phone.order.title}</p>
            <ol className="divide-y divide-dashed divide-line">
              {phone.order.lines.map((line) => (
                <li key={line.item} className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-1.5 py-2">
                  <span aria-hidden="true" className="font-display text-[0.9375rem] font-extrabold text-ketchup">
                    1×
                  </span>
                  <span>
                    <span className="block font-display text-[0.9375rem] font-bold leading-snug">{line.item}</span>
                    <span className="block text-[0.8125rem] leading-snug text-ink-soft">{line.detail}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <p className="thread-step bubble bubble-out" style={step(4.6)}>
            {phone.reply}
          </p>
        </div>
      </div>
      <figcaption className="text-[0.8125rem] text-muted">{phone.caption}</figcaption>
    </figure>
  );
}
