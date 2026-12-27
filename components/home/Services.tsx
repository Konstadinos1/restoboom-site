import Link from "next/link";
import { HOME, type ServiceId } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { KeepHyphensTogether, ROUTES, SERVICES_ANCHOR } from "./shared";

/** Each block links to the page that sells it: video plans live on the packages page. */
const SERVICE_ROUTE: Record<ServiceId, keyof (typeof ROUTES)["fr"]> = { video: "pricing", aiCalls: "aiCalls", custom: "custom" };

/** The three ways in, numbered: video to get noticed, AI calls so the phone gets answered, custom AI for the back office. */
export default function Services({ locale }: { locale: Locale }) {
  const t = HOME[locale].services;
  return (
    <section id={SERVICES_ANCHOR} aria-labelledby="services-h2" className="wrap scroll-mt-6 pb-20 md:pb-24">
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
        <h2 id="services-h2" className="display-lg max-w-[14em]">{t.h}</h2>
        <p className="copy max-w-[24em]">{t.p}</p>
      </div>
      <ol className="mt-12 grid gap-6 lg:grid-cols-3 lg:gap-8">
        {t.items.map((s, i) => (
          <li key={s.id} id={s.anchor} className="flex scroll-mt-6 flex-col rounded-[28px] border-2 border-ink p-7 md:p-8" data-service={s.id}>
            <div className="flex items-center gap-4">
              <p aria-hidden="true" className="font-display grid size-12 shrink-0 place-items-center rounded-full bg-ketchup text-[1.5rem] font-extrabold text-white">
                {i + 1}
              </p>
              <p className="font-semibold text-ketchup">{s.tag}</p>
            </div>
            <h3 className="display-md mt-6">
              <KeepHyphensTogether text={s.h} />
            </h3>
            <p className="copy mt-2.5">
              <KeepHyphensTogether text={s.p} />
            </p>
            {s.addon && (
              <p className="mt-5 rounded-2xl bg-ketchup-wash px-4 py-3 font-semibold" data-testid="service-addon">
                {s.addon.text}{" "}
                <Link href={`${ROUTES[locale][SERVICE_ROUTE[s.id]]}#${s.addon.anchor}`} className="link whitespace-nowrap" data-track="cta_click" data-track-label={`home_service_${s.id}_addon`}>
                  {s.addon.link}
                </Link>
              </p>
            )}
            <div className="mt-auto pt-8">
              <div className="border-t border-line pt-5" data-testid="service-price">
                <p className="fine">{s.priceFrom}</p>
                <p className="font-display mt-1 text-[2.25rem] font-extrabold leading-none tracking-[-0.03em]">{s.price}</p>
                <p className="mt-2 font-semibold">{s.priceUnit}</p>
                <p className="fine mt-1">{s.priceNote}</p>
              </div>
              <Link href={ROUTES[locale][SERVICE_ROUTE[s.id]]} className="btn btn-outline mt-6" data-track="cta_click" data-track-label={`home_service_${s.id}`}>
                {s.link}
              </Link>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
