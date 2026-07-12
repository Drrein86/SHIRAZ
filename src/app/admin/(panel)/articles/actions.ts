"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { assertAdmin } from "@/lib/admin-auth";
import {
  createArticle,
  updateArticle,
  deleteArticle,
  type ArticleFormData,
} from "@/lib/db/admin-articles";

function parseForm(formData: FormData): ArticleFormData {
  return {
    slug: String(formData.get("slug") ?? ""),
    titleHe: String(formData.get("titleHe") ?? ""),
    titleEn: String(formData.get("titleEn") ?? ""),
    excerptHe: String(formData.get("excerptHe") ?? ""),
    excerptEn: String(formData.get("excerptEn") ?? ""),
    contentHe: String(formData.get("contentHe") ?? "") || undefined,
    contentEn: String(formData.get("contentEn") ?? "") || undefined,
    categoryHe: String(formData.get("categoryHe") ?? ""),
    categoryEn: String(formData.get("categoryEn") ?? ""),
    image: String(formData.get("image") ?? ""),
    readingMinutes: Number(formData.get("readingMinutes") ?? 3),
  };
}

export async function saveArticle(formData: FormData) {
  await assertAdmin();
  const id = formData.get("id")?.toString();
  const data = parseForm(formData);

  if (id) {
    await updateArticle(id, data);
  } else {
    await createArticle(data);
  }

  revalidatePath("/admin/articles");
  revalidatePath("/he/journal");
  revalidatePath("/en/journal");
  redirect("/admin/articles?saved=1");
}

export async function removeArticle(id: string) {
  await assertAdmin();
  await deleteArticle(id);
  revalidatePath("/admin/articles");
  revalidatePath("/he/journal");
  revalidatePath("/en/journal");
}
