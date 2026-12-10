import type { Locale } from "@/lib/i18n";
import { HOME, PRICE_TIERS } from "@/lib/content";
import { faqJsonLd, softwareJsonLd } from "@/lib/seo";
import JsonLd from "./JsonLd";
import Hero from "./home/Hero";
import { Compliance, Platform, SceneBand, Samples, Steps } from "./home/Product";
import { Closer, FaqSection, Pricing } from "./home/Closing";

export default function HomeView({ locale }: { locale: Locale }) {
  const c = HOME[locale];
  return (
    <>
      <JsonLd data={[softwareJsonLd(locale, c.meta.description, PRICE_TIERS), faqJsonLd(c.faq.items)]} />
      <Hero locale={locale} />
      <SceneBand locale={locale} />
      <Platform locale={locale} />
      <Steps locale={locale} />
      <Samples locale={locale} />
      <Compliance locale={locale} />
      <Pricing locale={locale} />
      <FaqSection locale={locale} />
      <Closer locale={locale} />
    </>
  );
}
