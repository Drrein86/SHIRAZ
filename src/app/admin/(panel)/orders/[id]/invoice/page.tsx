import Link from "next/link";
import { notFound } from "next/navigation";
import { getOrderById } from "@/lib/db/orders";
import { formatPrice } from "@/lib/utils";
import { PrintButton } from "@/components/admin/PrintButton";

export default async function OrderInvoicePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const order = await getOrderById(id).catch(() => null);
  if (!order) notFound();

  return (
    <div className="min-h-screen bg-white p-8 print:p-4">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 flex items-start justify-between print:mb-6">
          <div>
            <p className="font-serif text-2xl tracking-[0.2em]">SHIRAZ</p>
            <p className="mt-1 text-xs text-[#9a9184]">Luxury Jewelry · Tel Aviv</p>
          </div>
          <div className="text-end text-sm">
            <p className="font-medium">חשבונית / Invoice</p>
            <p className="text-[#9a9184]">{order.orderNumber}</p>
            <p className="text-[#9a9184]">
              {new Date(order.createdAt).toLocaleDateString("he-IL")}
            </p>
          </div>
        </div>

        <section className="mb-8 grid gap-6 border-b border-black/10 pb-8 sm:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-wider text-[#9a9184]">לקוח</p>
            <p className="mt-2 font-medium">{order.customerName}</p>
            <p className="text-sm text-[#6f6557]">{order.customerEmail}</p>
            {order.customerPhone && (
              <p className="text-sm text-[#6f6557]">{order.customerPhone}</p>
            )}
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-[#9a9184]">פרטי הזמנה</p>
            <p className="mt-2 text-sm">סטטוס: {order.status}</p>
            <p className="text-sm">תשלום: {order.paymentStatus}</p>
            <p className="text-sm">משלוח: {order.shippingMethod}</p>
          </div>
        </section>

        <table className="mb-8 w-full text-sm">
          <thead>
            <tr className="border-b border-black/10 text-start text-xs uppercase tracking-wider text-[#9a9184]">
              <th className="pb-3">פריט</th>
              <th className="pb-3">כמות</th>
              <th className="pb-3 text-end">מחיר</th>
              <th className="pb-3 text-end">סה״כ</th>
            </tr>
          </thead>
          <tbody>
            {order.items.map((item) => (
              <tr key={item.id} className="border-b border-black/5">
                <td className="py-3">{item.nameHe}</td>
                <td className="py-3">{item.quantity}</td>
                <td className="py-3 text-end">{formatPrice(item.price, "he")}</td>
                <td className="py-3 text-end">
                  {formatPrice(item.price * item.quantity, "he")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="ms-auto max-w-xs space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-[#9a9184]">סה״כ</span>
            <span>{formatPrice(order.subtotal, "he")}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#9a9184]">משלוח</span>
            <span>{formatPrice(order.shippingCost, "he")}</span>
          </div>
          <div className="flex justify-between border-t border-black/10 pt-2 text-base font-medium">
            <span>סה״כ לתשלום</span>
            <span>{formatPrice(order.total, "he")}</span>
          </div>
        </div>

        <div className="mt-12 flex gap-4 print:hidden">
          <PrintButton />
          <Link
            href={`/admin/orders/${order.id}`}
            className="border border-black/10 px-6 py-2 text-xs uppercase tracking-wider"
          >
            חזרה
          </Link>
        </div>
      </div>
    </div>
  );
}
