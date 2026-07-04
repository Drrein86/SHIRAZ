import Link from "next/link";
import { notFound } from "next/navigation";
import { getOrderById } from "@/lib/db/orders";
import { formatPrice } from "@/lib/utils";
import { setOrderStatus } from "../actions";

const statuses = ["PENDING", "PAID", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"] as const;

export default async function AdminOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const order = await getOrderById(id).catch(() => null);
  if (!order) notFound();

  return (
    <div>
      <Link href="/admin/orders" className="text-xs text-[#b4915c] hover:underline">
        ← חזרה להזמנות
      </Link>

      <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl">{order.orderNumber}</h1>
          <p className="mt-1 text-sm text-[#6f6557]">
            {new Date(order.createdAt).toLocaleString("he-IL")}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <form action={setOrderStatus} className="flex items-center gap-2">
            <input type="hidden" name="id" value={order.id} />
            <select
              name="status"
              defaultValue={order.status}
              className="border border-black/10 px-3 py-2 text-sm"
            >
              {statuses.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            <button
              type="submit"
              className="bg-[#14110d] px-4 py-2 text-xs uppercase tracking-wider text-white"
            >
              עדכון
            </button>
          </form>
          <Link
            href={`/admin/orders/${order.id}/invoice`}
            target="_blank"
            className="border border-black/10 px-4 py-2 text-xs uppercase tracking-wider hover:border-[#b4915c]"
          >
            חשבונית
          </Link>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="rounded border border-black/8 bg-white p-5 shadow-sm">
          <h2 className="text-sm font-medium">פרטי לקוח</h2>
          <dl className="mt-4 space-y-2 text-sm">
            <div><dt className="text-[#9a9184]">שם</dt><dd>{order.customerName}</dd></div>
            <div><dt className="text-[#9a9184]">Email</dt><dd>{order.customerEmail}</dd></div>
            {order.customerPhone && (
              <div><dt className="text-[#9a9184]">טלפון</dt><dd>{order.customerPhone}</dd></div>
            )}
            <div><dt className="text-[#9a9184]">משלוח</dt><dd>{order.shippingMethod}</dd></div>
          </dl>
        </section>

        <section className="rounded border border-black/8 bg-white p-5 shadow-sm">
          <h2 className="text-sm font-medium">סיכום</h2>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-[#9a9184]">סה״כ</dt>
              <dd>{formatPrice(order.subtotal, "he")}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#9a9184]">משלוח</dt>
              <dd>{formatPrice(order.shippingCost, "he")}</dd>
            </div>
            <div className="flex justify-between border-t border-black/5 pt-2 font-medium">
              <dt>סה״כ לתשלום</dt>
              <dd>{formatPrice(order.total, "he")}</dd>
            </div>
          </dl>
        </section>
      </div>

      <section className="mt-6 rounded border border-black/8 bg-white p-5 shadow-sm">
        <h2 className="text-sm font-medium">פריטים</h2>
        <ul className="mt-4 divide-y divide-black/5">
          {order.items.map((item) => (
            <li key={item.id} className="flex justify-between py-3 text-sm">
              <span>{item.nameHe} × {item.quantity}</span>
              <span>{formatPrice(item.price * item.quantity, "he")}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
