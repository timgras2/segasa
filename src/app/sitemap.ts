import type { MetadataRoute } from "next";

export const dynamic = "force-static";

// Only published once a confirmed public origin exists, so no localhost
// URLs ever leak into a deployed sitemap.
export default function sitemap(): MetadataRoute.Sitemap {
  const origin = process.env.NEXT_PUBLIC_SITE_URL;
  if (!origin) return [];
  const routes = ["", "/services/programme"];
  return routes.map((route) => ({
    url: `${origin}${route}`,
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.8,
  }));
}
