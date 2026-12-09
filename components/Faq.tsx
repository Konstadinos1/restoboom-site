import type { ReactNode } from "react";

export type FaqItem = { q: string; a: ReactNode };

export default function Faq({ items }: { items: readonly FaqItem[] }) {
  return (
    <div className="border-t-2 border-navy">
      {items.map((item) => (
        <details key={item.q} className="group border-b border-line">
          <summary className="flex cursor-pointer list-none items-center gap-5 py-5 text-lg font-semibold">
            <span className="flex-1">{item.q}</span>
            <span className="faq-icon font-display grid size-9 shrink-0 place-items-center rounded-full bg-surface text-xl font-bold" aria-hidden="true">
              +
            </span>
          </summary>
          <div className="copy pb-6 pr-14">{item.a}</div>
        </details>
      ))}
    </div>
  );
}
