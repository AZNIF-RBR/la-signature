import type { MetadataRoute } from "next";

const routes = [
  "",
  "/services",
  "/professionals",
  "/individuals",
  "/area",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `https://la-signature.fr${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
