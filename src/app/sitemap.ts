import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/site-content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about/",
    "/services/",
    "/projects-and-clients/",
    "/safety-and-quality/",
    "/contact/",
  ];

  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    changeFrequency: route === "" ? "monthly" : "yearly",
    priority: route === "" ? 1.0 : route === "/services/" ? 0.9 : 0.8,
  }));
}
