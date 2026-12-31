import type { MetadataRoute } from "next";

import type { Lang } from "@/lib/i18n";
import { languageAlternates, pages, pageUrl, type PagePath } from "@/lib/pages";

const langs: Lang[] = ["nl", "en"];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return (Object.keys(pages) as PagePath[]).flatMap((path) =>
    langs.map((lang) => ({
      url: pageUrl(path, lang),
      lastModified: now,
      changeFrequency: pages[path].changeFrequency,
      priority: pages[path].priority,
      alternates: { languages: languageAlternates(path) },
    })),
  );
}
