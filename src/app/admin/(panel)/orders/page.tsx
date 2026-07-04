import Link from "next/link";
import { getOrders } from "@/lib/db/orders";
import { formatPrice } from "@/lib/utils";

export default async function AdminOrdersPage() {
  const orders = await getOrders().catch(() => []);

  return (
    <div>
      <h1 className="font-serif text-2xl">הזמנות</h1>
      <p className="mt-1 text-sm text-[#6f6557]">{orders.length} הזמנות</p>

      <div className="mt-6 overflow-x-auto rounded border border-black/8 bg-white shadow-sm">
        <table className="w-full min-w-[720px] text-sm">
          <thead>
            <tr className="border-b border-black/5 text-start text-xs uppercase tracking-wider text-[#9a9184]">
              <th className="px-4 py-3">מספר</th>
              <th className="px-4 py-3">לקוח</th>
              <th className="px-4 py-3">אימייל</th>
              <th className="px-4 py-3">סה״כ</th>
              <th className="px-4 py-3">סטטוס</th>
              <th className="px-4 py-3">תאריך</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id} className="border-b border-black/5 hover:bg-[#f8f7f4]">
                <td className="px-4 py-3 font-medium">{o.orderNumber}</td>
                <td className="px-4 py-3">{o.customerName}</td>
                <td className="px-4 py-3 text-[#9a9184]">{o.customerEmail}</td>
                <td className="px-4 py-3">{formatPrice(o.total, "he")}</td>
                <td className="px-4 py-3">
                  <span className="rounded bg-black/5 px-2 py-0.5 text-xs">{o.status}</span>
                </td>
                <td className="px-4 py-3 text-[#9a9184]">
                  {new Date(o.createdAt).toLocaleDateString("he-IL")}
                </td>
                <td className="px-4 py-3">
                  <Link href={`/admin/orders/${o.id}`} className="text-[#b4915c] hover:underline">
                    פרטים
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
