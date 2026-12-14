import type { Ticket } from "@/lib/content";

/**
 * The hero's illustration: the three services written as a fast-food order ticket, the kind every owner reads all day.
 * Plain text, so screen readers and search engines get the same list as everyone else.
 */
export default function OrderTicket({ ticket }: { ticket: Ticket }) {
  return (
    <figure className="mx-auto flex w-full max-w-[360px] flex-col items-center gap-4 md:mx-0" aria-label={ticket.label}>
      <div className="ticket w-full" data-testid="order-ticket">
        <div className="flex items-baseline justify-between gap-4 border-b-2 border-dashed border-line pb-3">
          <p className="font-display text-[1.375rem] font-extrabold">{ticket.title}</p>
          <p className="text-[0.875rem] font-semibold uppercase tracking-[0.08em] text-ketchup">{ticket.orderType}</p>
        </div>
        <ol className="divide-y divide-dashed divide-line">
          {ticket.lines.map((line) => (
            <li key={line.item} className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-2 py-3.5">
              <span aria-hidden="true" className="font-display text-[1.125rem] font-extrabold text-ketchup">
                1×
              </span>
              <span>
                <span className="block font-display text-[1.125rem] font-bold">{line.item}</span>
                <span className="block text-[0.9375rem] text-ink-soft">{line.detail}</span>
              </span>
            </li>
          ))}
        </ol>
        <p className="flex items-baseline justify-between gap-4 border-t-2 border-ink pt-3.5 font-display text-[1.125rem] font-extrabold">
          <span>{ticket.partLabel}</span>
          <span className="text-ketchup">{ticket.partValue}</span>
        </p>
      </div>
      <figcaption className="text-[0.875rem] text-muted">{ticket.caption}</figcaption>
    </figure>
  );
}
