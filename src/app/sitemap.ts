import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { realProjects } from "@/data/projects";
import { locales } from "@/i18n/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const languages = Object.fromEntries(
    locales.map((locale) => [locale, `${site.url}/${locale}`]),
  );

  const home = locales.map((locale) => ({
    url: `${site.url}/${locale}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 1,
    alternates: { languages },
  }));

  // Template entries are excluded — only real work belongs in a sitemap.
  const work = locales.flatMap((locale) =>
    realProjects.map((project) => ({
      url: `${site.url}/${locale}/work/${project.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  );

  return [...home, ...work];
}
