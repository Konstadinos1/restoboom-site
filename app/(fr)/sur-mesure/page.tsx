import type { Metadata } from "next";
import CustomView from "@/components/services/CustomView";
import { pageMetadata } from "@/lib/seo";
import { CUSTOM } from "@/lib/services";

export const metadata: Metadata = pageMetadata({ locale: "fr", path: "/sur-mesure/", title: CUSTOM.fr.meta.title, description: CUSTOM.fr.meta.description });

export default function SurMesurePage() {
  return <CustomView locale="fr" />;
}
