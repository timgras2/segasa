import type { MetadataRoute } from "next";

export const dynamic = "force-static";

// Mirrors the layout metadata: a local prototype stays noindex until a
// confirmed public origin is supplied via NEXT_PUBLIC_SITE_URL.
export default function robots(): MetadataRoute.Robots {
  const origin = process.env.NEXT_PUBLIC_SITE_URL;
  if (!origin) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${origin}/sitemap.xml`,
  };
}
