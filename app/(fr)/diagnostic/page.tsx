import DiagnosticForm from "@/components/DiagnosticForm";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  locale: "fr",
  path: "/diagnostic/",
  title: "Parlons de votre resto",
  description:
    "Un premier échange sur votre resto et le service qui vous intéresse : vidéo, appels IA ou une tâche à confier à l'IA. Sans engagement.",
});

export default function DiagnosticPage() {
  return (
    <section className="wrap grid gap-x-16 gap-y-10 pb-20 pt-8 md:pb-24 md:pt-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]" aria-labelledby="diagnostic-h1">
      <div className="min-w-0">
        <h1 id="diagnostic-h1" className="display-lg lg:text-[3.75rem]">
          Parlons de votre resto.
        </h1>
        <p className="lede mt-7">
          Dites-nous qui vous êtes. On vous rappelle pour parler du service qui vous intéresse : une vidéo de
          votre plat vedette, un assistant au téléphone, ou une tâche qui vous prend du temps chaque semaine.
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
