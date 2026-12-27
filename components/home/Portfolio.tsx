import Link from "next/link";
import { assetPath } from "@/lib/site";
import type { Locale } from "@/lib/i18n";
import { ROUTES } from "./shared";

const VIDEO_PATH = "/portfolio/bellepros-laval-440.mp4";
const POSTER_PATH = "/portfolio/bellepros-laval-440.webp";

const COPY = {
  fr: {
    eyebrow: "Projet vitrine · Laval, Québec",
    heading: "Nos réalisations.",
    title: "Bellepros Laval 440",
    intro: "Un aperçu du contenu réalisé dans notre propre restaurant : des plats en vedette, des coulisses et des concepts créatifs adaptés à la restauration rapide.",
    detail: "Stratégie promotionnelle, tournage sur place et montage de vidéos courtes. Des images réelles, sans promesse de résultats.",
    videoLabel: "Portfolio vidéo de RestoBoom : Bellepros Laval 440",
    caption: "34 secondes · Vidéo en français, sans piste audio.",
    descriptionLabel: "Description de la vidéo",
    description: "Le montage présente le restaurant Bellepros Laval 440, la préparation de poutines, de hamburgers et de smoked meat, des vidéos de produits et des sketches de Noël. Il illustre les services RestoBoom : stratégie de campagne, tournage et montage, contenu social, planification de la diffusion et suivi simple. Gestion des réseaux sociaux sur demande.",
    fallback: "Télécharger la vidéo de présentation",
    cta: "Voir les forfaits vidéo",
  },
  en: {
    eyebrow: "Showcase project · Laval, Québec",
    heading: "Our work.",
    title: "Bellepros Laval 440",
    intro: "A look at content created in our own restaurant: featured menu items, behind-the-scenes footage and creative concepts tailored to quick-service restaurants.",
    detail: "Promotional strategy, on-site filming and short-form editing. Real footage, without a promise of results.",
    videoLabel: "RestoBoom video portfolio: Bellepros Laval 440",
    caption: "34 seconds · French-language video, without an audio track.",
    descriptionLabel: "Video description",
    description: "The montage shows Bellepros Laval 440, the preparation of poutines, burgers and smoked meat, product videos and Christmas skits. It illustrates RestoBoom's services: campaign strategy, filming and editing, social content, publication planning and basic measurement. Social media management is available on request.",
    fallback: "Download the showcase video",
    cta: "See the video packages",
  },
} as const;

export default function Portfolio({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  return (
    <section id="realisations" aria-labelledby="portfolio-h2" className="border-y border-line bg-surface">
      <div className="wrap py-16 md:py-24">
        <p className="font-semibold text-ketchup">{t.eyebrow}</p>
        <h2 id="portfolio-h2" className="display-lg mt-3">{t.heading}</h2>
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] lg:gap-12">
          <figure className="min-w-0">
            <video aria-label={t.videoLabel} className="aspect-video w-full rounded-2xl border-2 border-ink bg-white object-contain" width={1280} height={720} controls playsInline muted preload="none" poster={assetPath(POSTER_PATH)}>
              <source src={assetPath(VIDEO_PATH)} type="video/mp4" />
              <a className="link" href={assetPath(VIDEO_PATH)}>{t.fallback}</a>
            </video>
            <figcaption className="fine mt-3">{t.caption}</figcaption>
            <details className="mt-3 text-sm text-ink-soft">
              <summary className="cursor-pointer font-semibold text-ink">{t.descriptionLabel}</summary>
              <p className="mt-2 leading-relaxed">{t.description}</p>
            </details>
          </figure>
          <div className="min-w-0">
            <h3 className="display-md">{t.title}</h3>
            <p className="lede mt-4">{t.intro}</p>
            <p className="copy mt-4">{t.detail}</p>
            <Link href={ROUTES[locale].pricing} className="btn btn-primary mt-7">{t.cta}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
