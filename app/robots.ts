import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

/**
 * Effective at https://restoboom.com/robots.txt. The GitHub Pages copy serves it at
 * /restoboom-site/robots.txt, which crawlers ignore; its pages canonicalize to restoboom.com.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin/"] }],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
