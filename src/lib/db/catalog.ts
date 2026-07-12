import type { Locale } from "@/i18n/config";
import type { Category, Product, Article } from "@/lib/data";
import {
  categories as staticCategories,
  products as staticProducts,
  articles as staticArticles,
  getProductsByCategory as staticGetByCategory,
} from "@/lib/data";
import { prisma } from "@/lib/prisma";
import type { Product as DbProduct, Category as DbCategory, Article as DbArticle } from "@prisma/client";

function mapCategory(c: DbCategory & { _count?: { products: number } }): Category {
  return {
    slug: c.slug,
    name: { he: c.nameHe, en: c.nameEn },
    image: c.image,
    count: c._count?.products ?? 0,
  };
}

function mapProduct(
  p: DbProduct & { category: DbCategory; images: { url: string; isHover: boolean; sortOrder: number }[] },
): Product {
  const sorted = [...p.images].sort((a, b) => a.sortOrder - b.sortOrder);
  const primary = sorted.find((i) => !i.isHover) ?? sorted[0];
  const hover = sorted.find((i) => i.isHover) ?? sorted[1] ?? primary;

  return {
    slug: p.slug,
    name: { he: p.nameHe, en: p.nameEn },
    category: p.category.slug,
    material: { he: p.materialHe, en: p.materialEn },
    description:
      p.descriptionHe || p.descriptionEn
        ? { he: p.descriptionHe ?? "", en: p.descriptionEn ?? "" }
        : undefined,
    price: p.price,
    compareAt: p.compareAt ?? undefined,
    image: primary?.url ?? "",
    hoverImage: hover?.url ?? primary?.url ?? "",
    stock: p.stock,
    isNew: p.isNew,
  };
}

function mapArticle(a: DbArticle): Article {
  return {
    slug: a.slug,
    title: { he: a.titleHe, en: a.titleEn },
    excerpt: { he: a.excerptHe, en: a.excerptEn },
    content:
      a.contentHe || a.contentEn
        ? { he: a.contentHe ?? "", en: a.contentEn ?? "" }
        : undefined,
    category: { he: a.categoryHe, en: a.categoryEn },
    image: a.image,
    date: a.publishedAt.toISOString().slice(0, 10),
    readingMinutes: a.readingMinutes,
  };
}

export async function getCategories(): Promise<Category[]> {
  try {
    const rows = await prisma.category.findMany({
      orderBy: { sortOrder: "asc" },
      include: { _count: { select: { products: { where: { status: "PUBLISHED" } } } } },
    });
    if (rows.length === 0) return staticCategories;
    return rows.map(mapCategory);
  } catch {
    return staticCategories;
  }
}

export async function getProducts(): Promise<Product[]> {
  try {
    const rows = await prisma.product.findMany({
      where: { status: "PUBLISHED" },
      include: { category: true, images: true },
      orderBy: { createdAt: "desc" },
    });
    if (rows.length === 0) return staticProducts;
    return rows.map(mapProduct);
  } catch {
    return staticProducts;
  }
}

export async function getFeaturedProducts(): Promise<Product[]> {
  try {
    const rows = await prisma.product.findMany({
      where: { status: "PUBLISHED", isFeatured: true },
      include: { category: true, images: true },
      take: 6,
    });
    if (rows.length > 0) return rows.map(mapProduct);
    const all = await getProducts();
    return all.slice(0, 6);
  } catch {
    return staticProducts.slice(0, 6);
  }
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  try {
    const row = await prisma.product.findUnique({
      where: { slug, status: "PUBLISHED" },
      include: { category: true, images: true },
    });
    if (!row) return staticProducts.find((p) => p.slug === slug) ?? null;
    return mapProduct(row);
  } catch {
    return staticProducts.find((p) => p.slug === slug) ?? null;
  }
}

export async function getProductsByCategory(slug: string): Promise<Product[]> {
  try {
    const rows = await prisma.product.findMany({
      where: { status: "PUBLISHED", category: { slug } },
      include: { category: true, images: true },
    });
    if (rows.length === 0) return staticGetByCategory(slug);
    return rows.map(mapProduct);
  } catch {
    return staticGetByCategory(slug);
  }
}

export async function getRelatedProducts(categorySlug: string, excludeSlug: string): Promise<Product[]> {
  const items = await getProductsByCategory(categorySlug);
  return items.filter((p) => p.slug !== excludeSlug).slice(0, 4);
}

export async function getArticles(): Promise<Article[]> {
  try {
    const rows = await prisma.article.findMany({ orderBy: { publishedAt: "desc" } });
    if (rows.length === 0) return staticArticles;
    return rows.map(mapArticle);
  } catch {
    return staticArticles;
  }
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  try {
    const row = await prisma.article.findUnique({ where: { slug } });
    if (!row) return staticArticles.find((a) => a.slug === slug) ?? null;
    return mapArticle(row);
  } catch {
    return staticArticles.find((a) => a.slug === slug) ?? null;
  }
}

export async function searchProducts(query: string, locale: Locale): Promise<Product[]> {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];
  const all = await getProducts();
  return all.filter(
    (p) =>
      p.name[locale].toLowerCase().includes(q) ||
      p.name.en.toLowerCase().includes(q) ||
      p.name.he.toLowerCase().includes(q) ||
      p.category.includes(q) ||
      p.material[locale].toLowerCase().includes(q) ||
      p.material.en.toLowerCase().includes(q),
  );
}

export type { Locale };
