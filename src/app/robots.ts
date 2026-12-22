import type { MetadataRoute } from "next";
import { absoluteSiteRoot } from "@/lib/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const root = absoluteSiteRoot();
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${root}/sitemap.xml`,
    host: root.replace(/^https?:\/\//, "").split("/")[0],
  };
}
