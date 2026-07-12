import { NextResponse } from "next/server";
import { getSiteUrl } from "@/lib/seo";
import { z } from "zod";
import { createOrder, linkStripeSession } from "@/lib/db/orders";
import { getStripe, isStripeEnabled } from "@/lib/stripe";
import { auth } from "@/auth";

const schema = z.object({
  customerName: z.string().min(2),
  customerEmail: z.string().email(),
  customerPhone: z.string().optional(),
  shippingMethod: z.literal("pickup").optional(),
  locale: z.enum(["he", "en"]).optional(),
  items: z
    .array(
      z.object({
        slug: z.string(),
        quantity: z.number().int().min(1),
      }),
    )
    .min(1),
});

export async function POST(request: Request) {
  if (!isStripeEnabled()) {
    return NextResponse.json({ error: "Stripe not configured" }, { status: 503 });
  }

  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json({ error: "Stripe not configured" }, { status: 503 });
  }

  try {
    const body = await request.json();
    const data = schema.parse(body);
    const session = await auth();
    const locale = data.locale ?? "he";
    const origin = request.headers.get("origin") ?? getSiteUrl();

    const order = await createOrder({
      customerName: data.customerName,
      customerEmail: data.customerEmail,
      customerPhone: data.customerPhone,
      shippingMethod: "pickup",
      userId: session?.user?.id,
      items: data.items.map((i) => ({ slug: i.slug, quantity: i.quantity })),
    });

    const stripeSession = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_email: data.customerEmail,
      line_items: order.items.map((item) => ({
        price_data: {
          currency: "ils",
          product_data: {
            name: locale === "he" ? item.nameHe : item.nameEn,
          },
          unit_amount: item.price * 100,
        },
        quantity: item.quantity,
      })),
      success_url: `${origin}/${locale}/checkout?success=1&order=${order.orderNumber}`,
      cancel_url: `${origin}/${locale}/checkout?cancelled=1`,
      metadata: {
        orderId: order.id,
        orderNumber: order.orderNumber,
      },
    });

    await linkStripeSession(order.id, stripeSession.id);

    return NextResponse.json({ url: stripeSession.url });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: "Invalid input" }, { status: 400 });
    }
    if (err instanceof Error && err.message === "INSUFFICIENT_STOCK") {
      return NextResponse.json({ error: "Insufficient stock" }, { status: 409 });
    }
    if (err instanceof Error && err.message === "NO_VALID_ITEMS") {
      return NextResponse.json({ error: "No valid items" }, { status: 400 });
    }
    console.error("Stripe checkout error:", err);
    return NextResponse.json({ error: "Checkout failed" }, { status: 500 });
  }
}
