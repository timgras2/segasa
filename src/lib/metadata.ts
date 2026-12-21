import { site } from "@/content/site";
import social from "@/content/social.json";

// Next.js replaces nested Open Graph objects at page boundaries. Include the
// shared image explicitly on each page with its own title/description.
export const sharedOpenGraph = {
  type: "website" as const,
  locale: "en_GB",
  siteName: site.name,
  images: [
    {
      url: "/opengraph-image.png",
      width: 1200,
      height: 630,
      alt: `${site.name}. ${social.headline.join(" ")} ${social.payoff}`,
    },
  ],
};
