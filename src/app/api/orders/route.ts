import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { createOrder } from "@/lib/db/orders";

const schema = z.object({
  customerName: z.string().min(2),
  customerEmail: z.string().email(),
  customerPhone: z.string().optional(),
  items: z
    .array(
      z.object({
        slug: z.string(),
        quantity: z.number().int().min(1),
      }),
    )
    .min(1),
});

/** Legacy endpoint — disabled in production; checkout uses Stripe API. */
export async function POST(request: Request) {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json({ error: "Not available" }, { status: 410 });
  }
  try {
    const body = await request.json();
    const data = schema.parse(body);
    const session = await auth();

    const order = await createOrder({
      customerName: data.customerName,
      customerEmail: data.customerEmail,
      customerPhone: data.customerPhone,
      shippingMethod: "pickup",
      userId: session?.user?.id,
      items: data.items,
    });

    return NextResponse.json({
      orderNumber: order.orderNumber,
      total: order.total,
      id: order.id,
    });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: "Invalid input" }, { status: 400 });
    }
    if (err instanceof Error && err.message === "NO_VALID_ITEMS") {
      return NextResponse.json({ error: "No valid items" }, { status: 400 });
    }
    if (err instanceof Error && err.message === "INSUFFICIENT_STOCK") {
      return NextResponse.json({ error: "Insufficient stock" }, { status: 409 });
    }
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 });
  }
}
