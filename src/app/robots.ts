import type { MetadataRoute } from "next";

// Concept site for an academic project: keep every page out of search engines.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", disallow: "/" },
  };
}
