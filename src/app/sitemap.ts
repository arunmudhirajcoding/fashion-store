import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

const PAGES = ["/", "/about/", "/contact/"];

export default function sitemap(): MetadataRoute.Sitemap {
  if (!SITE_URL) return [];
  return PAGES.map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: path === "/" ? ("weekly" as const) : ("monthly" as const),
    priority: path === "/" ? 1 : 0.5,
  }));
}
