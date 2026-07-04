import { getProducts } from "@/lib/db/catalog";
import { getSiteContent } from "@/lib/db/content";
import { isStripeEnabled } from "@/lib/stripe";
import { CheckoutContent, CheckoutSuccess } from "@/components/checkout/CheckoutContent";

export default async function CheckoutPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ success?: string; order?: string; cancelled?: string }>;
}) {
  const sp = await searchParams;
  const { locale: raw } = await params;
  const locale = raw === "en" ? "en" : "he";

  if (sp.success === "1" && sp.order) {
    return <CheckoutSuccess orderNumber={sp.order} />;
  }

  const [products, pickupAddress] = await Promise.all([
    getProducts(),
    getSiteContent("store.address", locale),
  ]);

  return (
    <CheckoutContent
      products={products}
      stripeEnabled={isStripeEnabled()}
      pickupAddress={pickupAddress}
    />
  );
}
