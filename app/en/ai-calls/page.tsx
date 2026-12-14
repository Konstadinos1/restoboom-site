import type { Metadata } from "next";
import AiCallsView from "@/components/services/AiCallsView";
import { pageMetadata } from "@/lib/seo";
import { AI_CALLS } from "@/lib/services";

export const metadata: Metadata = pageMetadata({ locale: "en", path: "/en/ai-calls/", title: AI_CALLS.en.meta.title, description: AI_CALLS.en.meta.description });

export default function EnAiCallsPage() {
  return <AiCallsView locale="en" />;
}
