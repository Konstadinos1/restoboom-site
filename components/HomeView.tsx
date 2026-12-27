import type { Locale } from "@/lib/i18n";
import { HOME } from "@/lib/content";
import { faqJsonLd, serviceJsonLd } from "@/lib/seo";
import JsonLd from "./JsonLd";
import Hero from "./home/Hero";
import Services from "./home/Services";
import Portfolio from "./home/Portfolio";
import { Proof, Trust } from "./home/Proof";
import { Closer, FaqSection } from "./home/Closing";

export default function HomeView({ locale }: { locale: Locale }) {
  const c = HOME[locale];
  return (
    <>
      <JsonLd data={[serviceJsonLd(locale, c.meta.title, c.meta.description), faqJsonLd(c.faq.items)]} />
      <Hero locale={locale} />
      <Services locale={locale} />
      <Portfolio locale={locale} />
      <Proof locale={locale} />
      <Trust locale={locale} />
      <FaqSection locale={locale} />
      <Closer locale={locale} />
    </>
  );
}
