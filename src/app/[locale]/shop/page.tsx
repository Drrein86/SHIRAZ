import { getProducts, getCategories } from "@/lib/db/catalog";
import { ShopContent } from "@/components/shop/ShopContent";

export default async function ShopPage() {
  const [products, categories] = await Promise.all([getProducts(), getCategories()]);
  return <ShopContent products={products} categories={categories} />;
}
