import type { MetadataRoute } from "next";
import { guides } from "@/lib/guides";
import { featured } from "@/lib/featured";
import { absolute } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absolute("/") },
    { url: absolute("/contact") },
    { url: absolute("/blog") },
    ...guides.map(guide => ({
      url: absolute("/blog/" + guide.slug),
      lastModified: guide.updated,
      images: [absolute(featured(guide.slug).image)]
    }))
  ];
}
