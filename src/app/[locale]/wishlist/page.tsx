import { getProducts } from "@/lib/db/catalog";
import { WishlistContent } from "@/components/wishlist/WishlistContent";

export default async function WishlistPage() {
  const products = await getProducts();
  return <WishlistContent products={products} />;
}
