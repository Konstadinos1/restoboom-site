import Link from "next/link";
import { CheckIcon, ROUTES } from "@/components/home/shared";
import type { Locale } from "@/lib/i18n";
import { CUSTOM } from "@/lib/services";

export default function CustomView({ locale }: { locale: Locale }) {
  const t = CUSTOM[locale];
  return (
    <>
      <section className="wrap pb-16 pt-8 md:pb-20 md:pt-14" aria-labelledby="custom-h1">
        <p className="font-semibold text-ketchup">{t.eyebrow}</p>
        <h1 id="custom-h1" className="display-xl mt-4 max-w-[12em]">{t.h1}</h1>
        <p className="lede mt-7 max-w-[34em]">{t.lede}</p>
        <div className="mt-12 max-w-[40em]">
          <h2 className="display-md">{t.examples.h}</h2>
          <ul className="mt-5 space-y-3">
            {t.examples.items.map((item) => (
              <li key={item} className="copy flex gap-3"><CheckIcon className="mt-1 text-ketchup" />{item}</li>
            ))}
          </ul>
        </div>
      </section>
      <section className="wrap pb-16 md:pb-20" aria-labelledby="custom-steps-h2">
        <h2 id="custom-steps-h2" className="display-lg">{t.steps.h}</h2>
        <ol className="mt-10 grid gap-6 md:grid-cols-3 md:gap-8">
          {t.steps.items.map((s, i) => (
            <li key={s.h} className="rounded-[28px] bg-surface p-8">
              <p aria-hidden="true" className="font-display grid size-14 place-items-center rounded-full bg-ketchup text-[1.75rem] font-extrabold text-white">{i + 1}</p>
              <h3 className="display-md mt-6">{s.h}</h3>
              <p className="copy mt-2.5">{s.p}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 max-w-[40em] rounded-2xl border-l-[6px] border-ketchup bg-surface px-5 py-4 font-semibold" data-testid="custom-note">{t.note}</p>
      </section>
      <section className="bg-ketchup text-white" aria-labelledby="custom-closer-h2">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-16 gap-y-8 py-16 md:py-20">
          <h2 id="custom-closer-h2" className="display-lg">{t.closer.h}</h2>
          <Link href={ROUTES[locale].diagnostic} className="btn btn-white btn-lg" data-track="cta_click" data-track-label="custom_bottom">
            {t.closer.cta}
          </Link>
        </div>
      </section>
    </>
  );
}
