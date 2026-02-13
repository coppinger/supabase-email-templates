import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://supabase-template-factory.com",
      lastModified: new Date(),
    },
  ];
}
