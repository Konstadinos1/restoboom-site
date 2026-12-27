"use client";

import { useEffect } from "react";

/**
 * The browser jumps to a #anchor before the page settles: web fonts swap in and the mock call above resizes once it
 * hydrates, which leaves the anchor a few hundred pixels off. Once fonts are ready, jump to it again, unless the
 * visitor has already scrolled on their own.
 */
export default function ScrollToHashOnLoad() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    let visitorScrolled = false;
    const markScrolled = () => {
      visitorScrolled = true;
    };
    const events = ["wheel", "touchmove", "keydown", "pointerdown"] as const;
    for (const e of events) window.addEventListener(e, markScrolled, { passive: true, once: true });

    let cancelled = false;
    const realign = () => {
      if (cancelled || visitorScrolled) return;
      const target = document.getElementById(id);
      if (!target) return;
      target.scrollIntoView({ block: "start" });
    };
    const fontsReady = document.fonts?.ready ?? Promise.resolve();
    fontsReady
      .then(() => requestAnimationFrame(() => requestAnimationFrame(realign)))
      .catch(() => realign());

    return () => {
      cancelled = true;
      for (const e of events) window.removeEventListener(e, markScrolled);
    };
  }, []);
  return null;
}
