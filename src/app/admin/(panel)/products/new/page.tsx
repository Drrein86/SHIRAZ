import Link from "next/link";
import { getAdminCategories } from "@/lib/db/admin-products";
import { ProductForm } from "@/components/admin/ProductForm";

export default async function NewProductPage() {
  const categories = await getAdminCategories().catch(() => []);

  return (
    <div>
      <Link href="/admin/products" className="text-xs text-[#b4915c] hover:underline">
        ← חזרה למוצרים
      </Link>
      <h1 className="mt-4 font-serif text-2xl">הוספת מוצר חדש</h1>
      <p className="mt-1 text-sm text-[#6f6557]">המוצר יופיע בחנות לאחר פרסום</p>
      <ProductForm categories={categories} />
    </div>
  );
}
