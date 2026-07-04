import Link from "next/link";
import { notFound } from "next/navigation";
import { getAdminProduct, getAdminCategories } from "@/lib/db/admin-products";
import { ProductForm } from "@/components/admin/ProductForm";
import { DeleteProductButton } from "@/components/admin/DeleteProductButton";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [product, categories] = await Promise.all([
    getAdminProduct(id).catch(() => null),
    getAdminCategories().catch(() => []),
  ]);

  if (!product) notFound();

  const primary = product.images.find((i) => !i.isHover) ?? product.images[0];
  const hover = product.images.find((i) => i.isHover) ?? product.images[1];

  return (
    <div>
      <Link href="/admin/products" className="text-xs text-[#b4915c] hover:underline">
        ← חזרה למוצרים
      </Link>
      <h1 className="mt-4 font-serif text-2xl">עריכת מוצר</h1>
      <ProductForm
        categories={categories}
        initial={{
          id: product.id,
          slug: product.slug,
          sku: product.sku,
          nameHe: product.nameHe,
          nameEn: product.nameEn,
          materialHe: product.materialHe,
          materialEn: product.materialEn,
          descriptionHe: product.descriptionHe ?? "",
          descriptionEn: product.descriptionEn ?? "",
          price: product.price,
          compareAt: product.compareAt,
          stock: product.stock,
          categoryId: product.categoryId,
          status: product.status,
          isNew: product.isNew,
          isFeatured: product.isFeatured,
          isSale: product.isSale,
          imageUrl: primary?.url ?? "",
          hoverImageUrl: hover?.url ?? "",
        }}
      />
      <DeleteProductButton id={product.id} />
    </div>
  );
}
