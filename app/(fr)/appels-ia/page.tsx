import type { Metadata } from "next";
import AiCallsView from "@/components/services/AiCallsView";
import { pageMetadata } from "@/lib/seo";
import { AI_CALLS } from "@/lib/services";

export const metadata: Metadata = pageMetadata({ locale: "fr", path: "/appels-ia/", title: AI_CALLS.fr.meta.title, description: AI_CALLS.fr.meta.description });

export default function AppelsIaPage() {
  return <AiCallsView locale="fr" />;
}
