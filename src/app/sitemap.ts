import type { MetadataRoute } from "next";
import { UNITS } from "@/lib/content";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/units/", ...UNITS.map((u) => `/units/${u.slug}/`), "/events/", "/construction/", "/contact/", "/credits/"];
  return paths.map((p) => ({ url: `${SITE.url}${p}`, changeFrequency: "monthly", priority: p === "/" ? 1 : 0.7 }));
}
