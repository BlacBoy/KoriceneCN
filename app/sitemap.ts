import type { MetadataRoute } from "next";
import { site, creators } from "@/lib/site";

// No lastModified: an honest date is better than "now" on every build, and it is optional in the sitemap format.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    ...creators.map((c) => ({ url: `${site.url}/creators/${c.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
    { url: `${site.url}/privacy`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
