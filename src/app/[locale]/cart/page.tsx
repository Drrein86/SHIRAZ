import { getProducts } from "@/lib/db/catalog";
import { CartContent } from "@/components/cart/CartContent";

export default async function CartPage() {
  const products = await getProducts();
  return <CartContent products={products} />;
}
