import type { MetadataRoute } from "next";
import { projects } from "@/data/portfolio";

export const dynamic = "force-static";

const SITE_URL = "https://thijmenkoster.nl";

export default function sitemap(): MetadataRoute.Sitemap {
  const projectEntries: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${SITE_URL}/project/${project.slug}`,
    lastModified: new Date("2026-12-08"),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    {
      url: SITE_URL,
      lastModified: new Date("2026-12-08"),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/over`,
      lastModified: new Date("2026-12-08"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...projectEntries,
  ];
}
