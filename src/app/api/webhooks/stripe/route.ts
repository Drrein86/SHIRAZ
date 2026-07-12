import { NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";
import { markOrderPaid } from "@/lib/db/orders";
import { getSiteContent } from "@/lib/db/content";
import { sendOrderEmails } from "@/lib/email";

export async function POST(request: Request) {
  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json({ error: "Stripe not configured" }, { status: 503 });
  }

  const body = await request.text();
  const sig = request.headers.get("stripe-signature");

  if (!sig || !process.env.STRIPE_WEBHOOK_SECRET) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  let event;
  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    const stripeSessionId = session.id;

    try {
      const order = await markOrderPaid(stripeSessionId);
      const pickupAddress = await getSiteContent("store.address", "he");
      await sendOrderEmails({
        orderNumber: order.orderNumber,
        customerName: order.customerName,
        customerEmail: order.customerEmail,
        total: order.total,
        pickupAddress,
        items: order.items.map((i) => ({
          name: i.nameHe,
          quantity: i.quantity,
          price: i.price,
        })),
      });
    } catch (err) {
      console.error("Webhook order update failed:", err);
      return NextResponse.json({ error: "Webhook handler failed" }, { status: 500 });
    }
  }

  return NextResponse.json({ received: true });
}
