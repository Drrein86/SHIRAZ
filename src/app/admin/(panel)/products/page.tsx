import { getAdminProducts } from "@/lib/db/admin-products";
import { ProductsManager } from "@/components/admin/ProductsManager";

export default async function AdminProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  const { saved } = await searchParams;
  let products: Awaited<ReturnType<typeof getAdminProducts>> = [];
  try {
    products = await getAdminProducts();
  } catch {
    /* db */
  }

  return <ProductsManager products={products} saved={saved === "1"} />;
}
