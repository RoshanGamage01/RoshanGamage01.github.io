import type { MetadataRoute } from "next";
import {
  getPublishedInsights,
  getPublishedProjects,
} from "@/content/profile";
import { absoluteSiteRoot, basePath } from "@/lib/site";

export const dynamic = "force-static";

function pageUrl(path: string): string {
  const root = absoluteSiteRoot();
  if (path === "/" || path === "") {
    return `${root}/`;
  }
  const normalised = path.startsWith("/") ? path : `/${path}`;
  return `${root}${normalised.endsWith("/") ? normalised : `${normalised}/`}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const publishedInsights = getPublishedInsights();

  // basePath is baked at build time; listed for clarity in the export.
  void basePath;

  return [
    {
      url: pageUrl("/"),
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...(publishedInsights.length > 0
      ? [
          {
            url: pageUrl("/insights"),
            lastModified,
            changeFrequency: "monthly" as const,
            priority: 0.6,
          },
        ]
      : []),
    ...getPublishedProjects().map((project) => ({
      url: pageUrl(`/projects/${project.slug}`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: project.featured ? 0.9 : 0.7,
    })),
  ];
}
