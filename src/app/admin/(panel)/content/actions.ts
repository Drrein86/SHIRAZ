"use server";

import { revalidatePath } from "next/cache";
import { upsertSiteContent } from "@/lib/db/content";

export async function saveContent(formData: FormData) {
  const key = String(formData.get("key") ?? "");
  const valueHe = String(formData.get("valueHe") ?? "");
  const valueEn = String(formData.get("valueEn") ?? "");

  if (!key) return;

  await upsertSiteContent(key, { valueHe, valueEn });
  revalidatePath("/he");
  revalidatePath("/en");
  revalidatePath("/admin/content");
}
