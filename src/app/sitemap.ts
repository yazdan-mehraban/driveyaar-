import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/env";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/instructors",
    "/how-it-works",
    "/skills",
    "/become-instructor",
    "/legal/terms",
    "/legal/privacy",
  ];

  return routes.map((path) => ({
    url: `${siteConfig.url}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}