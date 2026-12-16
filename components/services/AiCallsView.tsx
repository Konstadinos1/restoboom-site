import Faq from "@/components/Faq";
import ScrollToHashOnLoad from "@/components/ScrollToHashOnLoad";
import PilotForm from "@/components/PilotForm";
import DemoCall from "@/components/services/DemoCall";
import OrderTaking from "@/components/services/OrderTaking";
import ProposalNote from "@/components/ProposalNote";
import { CheckIcon } from "@/components/home/shared";
import type { Locale } from "@/lib/i18n";
import { AI_CALLS } from "@/lib/services";

export const APPLY_ANCHOR = "candidature";

function CrossIcon() {
  return (
    <svg aria-hidden="true" className="mt-0.5 shrink-0 text-ink" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

function Intro({ locale }: { locale: Locale }) {
  const t = AI_CALLS[locale];
  return (
    <section className="wrap pb-16 pt-8 md:pb-20 md:pt-14" aria-labelledby="ai-calls-h1">
      <p className="font-semibold text-ketchup">{t.eyebrow}</p>
      <h1 id="ai-calls-h1" className="display-xl mt-4 max-w-[12em]">{t.h1}</h1>
      <p className="lede mt-7 max-w-[34em]">{t.lede}</p>
      <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3">
        <a href={`#${APPLY_ANCHOR}`} className="btn btn-primary btn-lg" data-track="cta_click" data-track-label="ai_calls_hero">
          {t.cta}
        </a>
        <p className="font-semibold text-ink-soft">{t.ctaNote}</p>
      </div>
      <div className="mt-10 max-w-[40em] rounded-[28px] border-2 border-ink p-6 md:p-8" data-testid="ai-calls-price">
        <p className="display-price">{t.price.monthly}</p>
        <p className="mt-2 font-semibold">{t.price.monthlyUnit}</p>
        <p className="mt-1 font-semibold text-ketchup">{t.price.setup}</p>
        <p className="fine mt-3 max-w-[34em]">{t.price.note}</p>
        <ProposalNote locale={locale} id="aiCallsMinutes" className="mt-5" />
      </div>
    </section>
  );
}

function Audience({ locale }: { locale: Locale }) {
  const t = AI_CALLS[locale].audience;
  return (
    <section className="wrap py-16 md:py-20" aria-labelledby="ai-calls-audience-h2">
      <h2 id="ai-calls-audience-h2" className="display-lg">{t.h}</h2>
      <div className="mt-10 grid gap-x-8 gap-y-10 md:grid-cols-3">
        {t.items.map((card) => (
          <article key={card.t} className="border-t-[6px] border-ink pt-5">
            <h3 className="display-md">{card.t}</h3>
            <p className="copy mt-2.5">{card.d}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Scope({ locale }: { locale: Locale }) {
  const { does, doesNot } = AI_CALLS[locale];
  return (
    <section className="bg-surface" aria-labelledby="ai-calls-does-h2">
      <div className="wrap grid gap-x-16 gap-y-12 py-16 md:grid-cols-2 md:py-20">
        <div>
          <h2 id="ai-calls-does-h2" className="display-lg">{does.h}</h2>
          <ul className="mt-8 space-y-4">
            {does.items.map((item) => (
              <li key={item} className="copy flex gap-3"><CheckIcon className="mt-1 text-ketchup" />{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="display-lg">{doesNot.h}</h2>
          <ul className="mt-8 space-y-4">
            {doesNot.items.map((item) => (
              <li key={item} className="copy flex gap-3"><CrossIcon />{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** What the demo checks: approved answers, language switches and staff transfers (owner's brief, Dec 16 2026). */
function PilotSteps({ locale }: { locale: Locale }) {
  const t = AI_CALLS[locale].steps;
  return (
    <section className="wrap py-16 md:py-20" aria-labelledby="ai-calls-steps-h2">
      <h2 id="ai-calls-steps-h2" className="display-lg">{t.h}</h2>
      <ol className="mt-10 grid gap-6 md:grid-cols-3 md:gap-8">
        {t.items.map((s, i) => (
          <li key={s.h} className="rounded-[28px] bg-surface p-8">
            <p aria-hidden="true" className="font-display grid size-14 place-items-center rounded-full bg-ketchup text-[1.75rem] font-extrabold text-white">{i + 1}</p>
            <h3 className="display-md mt-6">{s.h}</h3>
            <p className="copy mt-2.5">{s.p}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Apply({ locale }: { locale: Locale }) {
  const t = AI_CALLS[locale].apply;
  return (
    <section id={APPLY_ANCHOR} className="wrap grid scroll-mt-6 gap-x-16 gap-y-10 pb-20 md:pb-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]" aria-labelledby="ai-calls-apply-h2">
      <div className="min-w-0">
        <h2 id="ai-calls-apply-h2" className="display-lg">{t.h}</h2>
        <p className="lede mt-7">{t.p}</p>
        <p className="mt-6 inline-block rounded-2xl bg-ketchup px-4 py-3 font-semibold text-white">{t.badge}</p>
      </div>
      <div className="min-w-0">
        <PilotForm locale={locale} />
      </div>
    </section>
  );
}

export default function AiCallsView({ locale }: { locale: Locale }) {
  const faq = AI_CALLS[locale].faq;
  return (
    <>
      <ScrollToHashOnLoad />
      <Intro locale={locale} />
      <DemoCall locale={locale} />
      <OrderTaking locale={locale} applyAnchor={APPLY_ANCHOR} />
      <Audience locale={locale} />
      <Scope locale={locale} />
      <PilotSteps locale={locale} />
      <section className="wrap grid gap-x-16 gap-y-8 pb-20 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:pb-24" aria-labelledby="ai-calls-faq-h2">
        <h2 id="ai-calls-faq-h2" className="display-lg">{faq.h}</h2>
        <Faq items={faq.items} />
      </section>
      <Apply locale={locale} />
    </>
  );
}
