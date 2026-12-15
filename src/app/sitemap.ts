import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { caseStudies } from "@/config/content/work";
import { certStories } from "@/config/content/certstories";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${site.url}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...caseStudies.map((c) => ({
      url: `${site.url}/work/${c.slug}/`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: site.url + "/work/awt/", lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 },
    ...certStories.map((c) => ({
      url: site.url + "/certs/" + c.slug + "/",
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    { url: `${site.url}/llms.txt`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${site.url}/llms-full.txt`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
  ];
}
