"use server";

import { revalidatePath } from "next/cache";
import { assertAdmin } from "@/lib/admin-auth";
import { updateCategory } from "@/lib/db/admin-products";

export async function saveCategory(formData: FormData) {
  await assertAdmin();
  const id = String(formData.get("id") ?? "");
  await updateCategory(id, {
    nameHe: String(formData.get("nameHe") ?? ""),
    nameEn: String(formData.get("nameEn") ?? ""),
    image: String(formData.get("image") ?? ""),
    sortOrder: Number(formData.get("sortOrder") ?? 0),
  });
  revalidatePath("/admin/categories");
}
