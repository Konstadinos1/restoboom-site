import { CheckIcon } from "@/components/home/shared";
import type { Locale } from "@/lib/i18n";
import { AI_CALLS, type OrderingContent } from "@/lib/services";

export const ORDERING_ANCHOR = "commandes";

/** The example ticket: what reaches the restaurant once the caller has confirmed the order. Labelled as an example. */
function OrderTicket({ t }: { t: OrderingContent["ticket"] }) {
  return (
    <figure className="rounded-[28px] border-2 border-dashed border-ink bg-white p-6 md:p-7" data-testid="ordering-ticket">
      <figcaption className="flex items-center justify-between gap-4">
        <span className="font-display text-[1.375rem] font-extrabold leading-tight">{t.title}</span>
        <span className="shrink-0 rounded-full bg-ketchup px-3 py-1 text-sm font-semibold text-white">{t.label}</span>
      </figcaption>
      <p className="fine mt-1">{t.meta}</p>
      <ul className="mt-5 space-y-2 border-y border-line py-4">
        {t.lines.map((line) => (
          <li key={line.item} className="flex gap-3 font-semibold">
            <span className="w-8 shrink-0 tabular-nums text-ketchup">{line.qty}&nbsp;×</span>
            <span className="min-w-0">{line.item}</span>
          </li>
        ))}
      </ul>
      <p className="copy mt-4 flex gap-2.5">
        <CheckIcon className="mt-1 text-ketchup" />
        {t.confirmed}
      </p>
      <div className="mt-5" data-testid="ordering-destinations">
        <p className="font-semibold">{t.sentTo}</p>
        <ul className="mt-2 flex flex-wrap items-center gap-2">
          {t.destinations.map((d, i) => (
            <li key={d} className="flex items-center gap-2">
              {i > 0 && <span className="fine">{t.or}</span>}
              <span className="rounded-full border-2 border-ink px-3 py-1 text-sm font-semibold">{d}</span>
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
}

function OrderingSteps({ steps }: { steps: OrderingContent["steps"] }) {
  return (
    <ol className="mt-10 space-y-6">
      {steps.map((s, i) => (
        <li key={s.h} className="flex gap-5">
          <p aria-hidden="true" className="font-display grid size-12 shrink-0 place-items-center rounded-full bg-ketchup text-[1.5rem] font-extrabold text-white">
            {i + 1}
          </p>
          <div className="min-w-0">
            <h3 className="display-md">{s.h}</h3>
            <p className="copy mt-1.5">{s.p}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/**
 * « Prise de commandes IA »: the option that takes the order over the phone and sends it to the POS, or to a kitchen tablet
 * or printer when the POS can't receive it. Quote-based; it names no POS brand.
 */
export default function OrderTaking({ locale, applyAnchor }: { locale: Locale; applyAnchor: string }) {
  const t = AI_CALLS[locale].ordering;
  return (
    <section id={ORDERING_ANCHOR} className="scroll-mt-6 bg-surface" aria-labelledby="ai-calls-ordering-h2" data-testid="ordering">
      <div className="wrap grid gap-x-16 gap-y-12 py-16 md:py-20 lg:grid-cols-2">
        <div className="min-w-0">
          <p className="font-semibold text-ketchup">{t.eyebrow}</p>
          <h2 id="ai-calls-ordering-h2" className="display-lg mt-4">{t.h}</h2>
          <p className="lede mt-7">{t.p}</p>
          <OrderingSteps steps={t.steps} />
        </div>
        <div className="min-w-0 space-y-6">
          <OrderTicket t={t.ticket} />
          <div className="rounded-[28px] border-2 border-ink bg-white p-6 md:p-7">
            <h3 className="display-md">{t.rules.h}</h3>
            <ul className="mt-5 space-y-3">
              {t.rules.items.map((item) => (
                <li key={item} className="copy flex gap-3"><CheckIcon className="mt-1 text-ketchup" />{item}</li>
              ))}
            </ul>
          </div>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-5 rounded-[28px] bg-ink p-6 text-white md:p-7" data-testid="ordering-price">
            <div className="min-w-0 flex-1 basis-[14rem]">
              <p className="font-semibold">{t.price.tag}</p>
              <p className="font-display mt-1 text-[2.25rem] font-extrabold leading-none tracking-[-0.03em]">{t.price.value}</p>
              <p className="mt-3 text-white/80">{t.price.note}</p>
            </div>
            <a href={`#${applyAnchor}`} className="btn btn-primary" data-track="cta_click" data-track-label="ai_calls_ordering">
              {t.cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
