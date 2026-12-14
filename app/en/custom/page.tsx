import type { Metadata } from "next";
import CustomView from "@/components/services/CustomView";
import { pageMetadata } from "@/lib/seo";
import { CUSTOM } from "@/lib/services";

export const metadata: Metadata = pageMetadata({ locale: "en", path: "/en/custom/", title: CUSTOM.en.meta.title, description: CUSTOM.en.meta.description });

export default function EnCustomPage() {
  return <CustomView locale="en" />;
}
