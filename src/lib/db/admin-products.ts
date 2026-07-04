import { prisma } from "@/lib/prisma";
import type { ProductStatus } from "@prisma/client";

export type ProductFormData = {
  slug: string;
  sku: string;
  nameHe: string;
  nameEn: string;
  materialHe: string;
  materialEn: string;
  descriptionHe?: string;
  descriptionEn?: string;
  price: number;
  compareAt?: number | null;
  stock: number;
  categoryId: string;
  status: ProductStatus;
  isNew: boolean;
  isFeatured: boolean;
  isSale: boolean;
  imageUrl: string;
  hoverImageUrl: string;
};

export async function getAdminProducts() {
  return prisma.product.findMany({
    include: { category: true, images: true },
    orderBy: { updatedAt: "desc" },
  });
}

export async function getAdminProduct(id: string) {
  return prisma.product.findUnique({
    where: { id },
    include: { category: true, images: true },
  });
}

export async function getAdminCategories() {
  return prisma.category.findMany({ orderBy: { sortOrder: "asc" } });
}

export async function createProduct(data: ProductFormData) {
  const { imageUrl, hoverImageUrl, ...rest } = data;
  return prisma.product.create({
    data: {
      ...rest,
      compareAt: rest.compareAt ?? null,
      images: {
        create: [
          { url: imageUrl, sortOrder: 0, isHover: false },
          { url: hoverImageUrl, sortOrder: 1, isHover: true },
        ],
      },
    },
  });
}

export async function updateProduct(id: string, data: ProductFormData) {
  const { imageUrl, hoverImageUrl, ...rest } = data;

  await prisma.productImage.deleteMany({ where: { productId: id } });

  return prisma.product.update({
    where: { id },
    data: {
      ...rest,
      compareAt: rest.compareAt ?? null,
      images: {
        create: [
          { url: imageUrl, sortOrder: 0, isHover: false },
          { url: hoverImageUrl, sortOrder: 1, isHover: true },
        ],
      },
    },
  });
}

export async function deleteProduct(id: string) {
  return prisma.product.delete({ where: { id } });
}

export async function updateCategory(
  id: string,
  data: { nameHe: string; nameEn: string; image: string; sortOrder: number },
) {
  return prisma.category.update({ where: { id }, data });
}
