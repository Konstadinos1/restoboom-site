import DiagnosticForm from "@/components/DiagnosticForm";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  locale: "fr",
  path: "/diagnostic/",
  title: "Parlons de votre pizzeria",
  description:
    "Un premier appel pour parler de votre pizzeria, de vos objectifs de contenu, du tournage et du forfait qui vous convient. Sans engagement.",
});

export default function DiagnosticPage() {
  return (
    <section className="wrap grid gap-x-16 gap-y-10 pb-20 pt-8 md:pb-24 md:pt-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]" aria-labelledby="diagnostic-h1">
      <div className="min-w-0">
        <h1 id="diagnostic-h1" className="display-lg lg:text-[3.75rem]">
          Parlons de votre pizzeria.
        </h1>
        <p className="lede mt-7">
          Dites-nous qui vous êtes. On vous rappelle pour parler de ce que vous voulez montrer, de vos
          objectifs, du tournage et du forfait qui vous convient : une fois ou chaque mois.
        </p>
        <p className="mt-6 inline-block rounded-2xl bg-ketchup px-4 py-3 font-semibold text-white">
          Sans engagement. On vous écrit sous 2 jours ouvrables.
        </p>
      </div>
      <div className="min-w-0">
        <DiagnosticForm locale="fr" />
      </div>
    </section>
  );
}
