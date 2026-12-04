import type { MetadataRoute } from "next";
import { PROJECTS } from "@/data/projects";

export const dynamic = "force-static";

const BASE_URL = "https://modernsites.pk";

export default function sitemap(): MetadataRoute.Sitemap {
  const caseStudies = PROJECTS.map((project) => ({
    url: `${BASE_URL}/work/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...caseStudies,
  ];
}
