import DiagnosticForm from "@/components/DiagnosticForm";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  locale: "en",
  path: "/en/diagnostic/",
  title: "Free diagnostic",
  description:
    "Free diagnostic of your online presence: Google profile, menu, reviews. 30 minutes, your real scenarios, no slide deck.",
});

export default function EnDiagnosticPage() {
  return (
    <section className="wrap grid gap-x-16 gap-y-10 pb-20 pt-8 md:pb-24 md:pt-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]" aria-labelledby="diagnostic-h1">
      <div className="min-w-0">
        <h1 id="diagnostic-h1" className="display-lg lg:text-[3.75rem]">
          Your restaurant online, gone over properly.
        </h1>
        <p className="lede mt-7">
          Fill in the form. We look at your Google profile, your online menu and your reviews. Then we call
          you back: three concrete findings, 30 minutes, no slide deck.
        </p>
        <p className="mt-6 inline-block rounded-2xl bg-ketchup px-4 py-3 font-semibold text-white">
          Free. No commitment. We write back within 2 business days.
        </p>
      </div>
      <div className="min-w-0">
        <DiagnosticForm locale="en" />
      </div>
    </section>
  );
}
