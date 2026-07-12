"use server";

import { revalidatePath } from "next/cache";
import { assertAdmin } from "@/lib/admin-auth";
import { upsertSiteContent } from "@/lib/db/content";

export async function saveContent(formData: FormData) {
  await assertAdmin();
  const key = String(formData.get("key") ?? "");
  const valueHe = String(formData.get("valueHe") ?? "");
  const valueEn = String(formData.get("valueEn") ?? "");

  if (!key) return;

  await upsertSiteContent(key, { valueHe, valueEn });
  revalidatePath("/he", "layout");
  revalidatePath("/en", "layout");
  revalidatePath("/admin/content");
}
