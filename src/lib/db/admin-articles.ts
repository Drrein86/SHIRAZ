import { prisma } from "@/lib/prisma";

export type ArticleFormData = {
  slug: string;
  titleHe: string;
  titleEn: string;
  excerptHe: string;
  excerptEn: string;
  contentHe?: string;
  contentEn?: string;
  categoryHe: string;
  categoryEn: string;
  image: string;
  readingMinutes: number;
};

export async function getAdminArticles() {
  return prisma.article.findMany({ orderBy: { publishedAt: "desc" } });
}

export async function getAdminArticle(id: string) {
  return prisma.article.findUnique({ where: { id } });
}

export async function createArticle(data: ArticleFormData) {
  return prisma.article.create({
    data: {
      slug: data.slug,
      titleHe: data.titleHe,
      titleEn: data.titleEn,
      excerptHe: data.excerptHe,
      excerptEn: data.excerptEn,
      contentHe: data.contentHe,
      contentEn: data.contentEn,
      categoryHe: data.categoryHe,
      categoryEn: data.categoryEn,
      image: data.image,
      readingMinutes: data.readingMinutes,
    },
  });
}

export async function updateArticle(id: string, data: ArticleFormData) {
  return prisma.article.update({
    where: { id },
    data: {
      slug: data.slug,
      titleHe: data.titleHe,
      titleEn: data.titleEn,
      excerptHe: data.excerptHe,
      excerptEn: data.excerptEn,
      contentHe: data.contentHe,
      contentEn: data.contentEn,
      categoryHe: data.categoryHe,
      categoryEn: data.categoryEn,
      image: data.image,
      readingMinutes: data.readingMinutes,
    },
  });
}

export async function deleteArticle(id: string) {
  return prisma.article.delete({ where: { id } });
}
