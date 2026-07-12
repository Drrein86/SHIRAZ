"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { assertAdmin } from "@/lib/admin-auth";
import {
  createProduct,
  updateProduct,
  deleteProduct,
  getAdminProduct,
  type ProductFormData,
} from "@/lib/db/admin-products";
import { prisma } from "@/lib/prisma";
import type { ProductStatus } from "@prisma/client";

function parseForm(formData: FormData): ProductFormData {
  return {
    slug: String(formData.get("slug") ?? ""),
    sku: String(formData.get("sku") ?? ""),
    nameHe: String(formData.get("nameHe") ?? ""),
    nameEn: String(formData.get("nameEn") ?? ""),
    materialHe: String(formData.get("materialHe") ?? ""),
    materialEn: String(formData.get("materialEn") ?? ""),
    descriptionHe: String(formData.get("descriptionHe") ?? "") || undefined,
    descriptionEn: String(formData.get("descriptionEn") ?? "") || undefined,
    price: Number(formData.get("price") ?? 0),
    compareAt: formData.get("compareAt") ? Number(formData.get("compareAt")) : null,
    stock: Number(formData.get("stock") ?? 0),
    categoryId: String(formData.get("categoryId") ?? ""),
    status: String(formData.get("status") ?? "PUBLISHED") as ProductStatus,
    isNew: formData.get("isNew") === "on",
    isFeatured: formData.get("isFeatured") === "on",
    isSale: formData.get("isSale") === "on",
    imageUrl: String(formData.get("imageUrl") ?? ""),
    hoverImageUrl: String(formData.get("hoverImageUrl") ?? ""),
  };
}

export async function saveProduct(formData: FormData) {
  await assertAdmin();
  const id = formData.get("id")?.toString();
  const data = parseForm(formData);

  if (id) {
    await updateProduct(id, data);
    revalidatePath("/admin/products");
    revalidatePath("/he/shop");
    revalidatePath("/en/shop");
    revalidatePath(`/he/product/${data.slug}`);
    revalidatePath(`/en/product/${data.slug}`);
    redirect("/admin/products?saved=1");
  }

  await createProduct(data);
  revalidatePath("/admin/products");
  revalidatePath("/he/shop");
  redirect("/admin/products?saved=1");
}

export async function toggleProductStatus(id: string) {
  await assertAdmin();
  const product = await getAdminProduct(id);
  if (!product) return;

  const next = product.status === "PUBLISHED" ? "HIDDEN" : "PUBLISHED";

  await prisma.product.update({
    where: { id },
    data: { status: next },
  });

  revalidatePath("/admin/products");
  revalidatePath("/he/shop");
}

export async function removeProduct(id: string) {
  await assertAdmin();
  await deleteProduct(id);
  revalidatePath("/admin/products");
  redirect("/admin/products");
}
