import { redirect } from "next/navigation";
import { getProducts } from "@/lib/db/catalog";
import { getSiteContent } from "@/lib/db/content";
import { getPaidOrderByNumber } from "@/lib/db/orders";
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
    const paid = await getPaidOrderByNumber(sp.order);
    if (!paid) {
      redirect(`/${locale}/checkout?cancelled=1`);
    }
    return <CheckoutSuccess orderNumber={paid.orderNumber} />;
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
      cancelled={sp.cancelled === "1"}
    />
  );
}
