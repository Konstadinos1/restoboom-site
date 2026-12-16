import DiagnosticForm from "@/components/DiagnosticForm";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  locale: "en",
  path: "/en/diagnostic/",
  title: "Let's talk about your restaurant",
  description:
    "A first conversation about your restaurant and the service you're after: video, AI calls or a task to hand to AI. No commitment.",
});

export default function EnDiagnosticPage() {
  return (
    <section className="wrap grid gap-x-16 gap-y-10 pb-20 pt-8 md:pb-24 md:pt-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]" aria-labelledby="diagnostic-h1">
      <div className="min-w-0">
        <h1 id="diagnostic-h1" className="display-lg lg:text-[3.75rem]">
          Let&apos;s talk about your restaurant.
        </h1>
        <p className="lede mt-7">
          Tell us who you are. We&apos;ll call you back about the service you&apos;re after: a video of your
          signature dish, a phone assistant, or a task that takes up your time every week.
        </p>
        <p className="mt-6 inline-block rounded-2xl bg-ketchup px-4 py-3 font-semibold text-white">
          No commitment. We write back within 2 business days.
        </p>
      </div>
      <div className="min-w-0">
        <DiagnosticForm locale="en" />
      </div>
    </section>
  );
}
