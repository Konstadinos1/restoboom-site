import { HOME } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { CheckIcon } from "./shared";

/** The problem, said once and loud: the ketchup band. */
export function SceneBand({ locale }: { locale: Locale }) {
  const t = HOME[locale].scene;
  return (
    <section aria-labelledby="scene-h2" className="bg-ketchup text-white">
      <div className="wrap flex flex-wrap items-baseline gap-x-16 gap-y-6 py-16 md:py-20">
        <h2 id="scene-h2" className="display-time">{t.h}</h2>
        <div className="min-w-0 flex-[1_1_26rem]">
          <p className="text-[clamp(1.25rem,1rem+0.9vw,1.625rem)] font-medium leading-[1.4]">{t.p}</p>
          <p className="mt-4 text-lg font-semibold">{t.resolve}</p>
        </div>
      </div>
    </section>
  );
}

export function Platform({ locale }: { locale: Locale }) {
  const t = HOME[locale].platform;
  return (
    <section id="plateforme" aria-labelledby="platform-h2" className="wrap pb-10 pt-20 md:pt-26">
      <h2 id="platform-h2" className="display-lg max-w-[14em]">{t.h}</h2>
      <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {t.modules.map((m) => (
          <article key={m.id} id={m.id} aria-labelledby={`mod-${m.id}`} className="border-t-[6px] border-navy pt-5">
            <h3 id={`mod-${m.id}`} className="display-md">{m.tag}</h3>
            <p className="copy mt-2.5">{m.p}</p>
            <ul className="mt-4 space-y-1.5 text-[0.9375rem] font-semibold">
              {m.specs.map((spec) => (
                <li key={spec} className="flex gap-2">
                  <CheckIcon className="mt-0.5 text-ketchup" />
                  {spec}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

/** A real sequence, so the numbers carry meaning. */
export function Steps({ locale }: { locale: Locale }) {
  const t = HOME[locale].steps;
  return (
    <section aria-labelledby="how-h2" className="wrap py-20 md:py-22">
      <h2 id="how-h2" className="display-lg">{t.h}</h2>
      <ol className="mt-12 grid gap-6 md:grid-cols-3 md:gap-8">
        {t.items.map((s, i) => (
          <li key={s.h} className="rounded-[28px] bg-surface p-8">
            <p aria-hidden="true" className="font-display grid size-14 place-items-center rounded-full bg-ketchup text-[1.75rem] text-white font-extrabold">
              {i + 1}
            </p>
            <h3 className="display-md mt-6">{s.h}</h3>
            <p className="copy mt-2.5">{s.p}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Samples({ locale }: { locale: Locale }) {
  const t = HOME[locale].samples;
  return (
    <section aria-labelledby="samples-h2" className="wrap pb-20 md:pb-24">
      <h2 id="samples-h2" className="display-lg">{t.h}</h2>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {t.items.map((s) => (
          <figure key={s.label} className="flex flex-col rounded-[28px] border-2 border-line p-6">
            <figcaption className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <span className="font-semibold">{s.label}</span>
              <span className="fine">{s.channel}</span>
            </figcaption>
            <blockquote className="bubble bubble-in mt-5 max-w-none bg-surface">{s.body}</blockquote>
          </figure>
        ))}
      </div>
      <p className="fine mt-6">{t.note}</p>
    </section>
  );
}

/** The navy band: the part a Québec owner gets asked about by the accountant. */
export function Compliance({ locale }: { locale: Locale }) {
  const t = HOME[locale].compliance;
  return (
    <section id="conformite" aria-labelledby="compliance-h2" className="bg-navy text-white">
      <div className="wrap py-20 md:py-24">
        <h2 id="compliance-h2" className="display-lg max-w-[15em]">{t.h}</h2>
        <p className="mt-6 max-w-[38em] text-lg leading-relaxed text-on-navy">{t.p}</p>
        <dl className="mt-12 grid gap-8 md:grid-cols-3">
          {t.items.map((row) => (
            <div key={row.t} className="border-t-[6px] border-ketchup pt-5">
              <dt className="display-md">{row.t}</dt>
              <dd className="mt-2 text-on-navy">{row.d}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
