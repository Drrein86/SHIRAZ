import type { MetadataRoute } from "next";
import { getProducts, getCategories, getArticles } from "@/lib/db/catalog";
import { getSiteUrl } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = getSiteUrl();
  const locales = ["he", "en"] as const;

  const staticPaths = [
    "",
    "/shop",
    "/collections",
    "/about",
    "/journal",
    "/piercing",
    "/contact",
    "/info",
    "/privacy",
    "/terms",
    "/cart",
    "/wishlist",
    "/checkout",
    "/search",
    "/login",
  ];

  const [products, categories, articles] = await Promise.all([
    getProducts(),
    getCategories(),
    getArticles(),
  ]);

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const path of staticPaths) {
      entries.push({
        url: `${base}/${locale}${path}`,
        lastModified: new Date(),
        changeFrequency: path === "" ? "daily" : "weekly",
        priority: path === "" ? 1 : 0.7,
      });
    }

    for (const product of products) {
      entries.push({
        url: `${base}/${locale}/product/${product.slug}`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }

    for (const cat of categories) {
      entries.push({
        url: `${base}/${locale}/collections/${cat.slug}`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.75,
      });
    }

    for (const article of articles) {
      entries.push({
        url: `${base}/${locale}/journal/${article.slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.6,
      });
    }
  }

  return entries;
}
