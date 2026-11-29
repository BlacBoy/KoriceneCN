import type { MetadataRoute } from "next";
import { site, creators } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: site.url, lastModified: now },
    { url: `${site.url}/privacy`, lastModified: now },
    ...creators.map((c) => ({ url: `${site.url}/creators/${c.slug}`, lastModified: now })),
  ];
}
