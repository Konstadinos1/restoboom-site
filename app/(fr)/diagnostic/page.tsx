import DiagnosticForm from "@/components/DiagnosticForm";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  locale: "fr",
  path: "/diagnostic/",
  title: "Diagnostic gratuit",
  description:
    "Diagnostic gratuit de votre présence en ligne : fiche Google, menu, avis. 30 minutes, vos vrais scénarios, pas de diapositives.",
});

export default function DiagnosticPage() {
  return (
    <section className="wrap grid gap-x-16 gap-y-10 pb-20 pt-8 md:pb-24 md:pt-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]" aria-labelledby="diagnostic-h1">
      <div className="min-w-0">
        <h1 id="diagnostic-h1" className="display-lg lg:text-[3.75rem]">
          Votre resto en ligne, passé au peigne.
        </h1>
        <p className="lede mt-7">
          Remplissez le formulaire. On regarde votre fiche Google, votre menu en ligne et vos avis. Puis on
          vous rappelle : trois constats concrets, 30 minutes, pas de diapositives.
        </p>
        <p className="mt-6 inline-block rounded-2xl bg-ketchup px-4 py-3 font-semibold text-white">
          Gratuit. Sans engagement. On vous écrit sous 2 jours ouvrables.
        </p>
      </div>
      <div className="min-w-0">
        <DiagnosticForm locale="fr" />
      </div>
    </section>
  );
}
