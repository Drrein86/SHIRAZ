import Link from "next/link";
import { getDashboardStats } from "@/lib/db/orders";
import { formatPrice } from "@/lib/utils";

export default async function AdminDashboardPage() {
  let stats = {
    orderCount: 0,
    productCount: 0,
    customerCount: 0,
    revenue: 0,
    recentOrders: [] as Awaited<ReturnType<typeof getDashboardStats>>["recentOrders"],
    topProducts: [] as Awaited<ReturnType<typeof getDashboardStats>>["topProducts"],
  };

  try {
    stats = await getDashboardStats();
  } catch {
    /* db not ready */
  }

  const cards = [
    { label: "הזמנות", value: stats.orderCount },
    { label: "מוצרים", value: stats.productCount },
    { label: "לקוחות", value: stats.customerCount },
    { label: "הכנסות", value: formatPrice(stats.revenue, "he") },
  ];

  return (
    <div>
      <h1 className="font-serif text-2xl text-[#14110d]">דשבורד</h1>
      <p className="mt-1 text-sm text-[#6f6557]">סקירה כללית של SHIRAZ</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(({ label, value }) => (
          <div
            key={label}
            className="rounded border border-black/8 bg-white p-5 shadow-sm"
          >
            <p className="text-xs uppercase tracking-wider text-[#9a9184]">{label}</p>
            <p className="mt-2 font-serif text-3xl text-[#14110d]">{value}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <section className="rounded border border-black/8 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-medium">הזמנות אחרונות</h2>
            <Link href="/admin/orders" className="text-xs text-[#b4915c] hover:underline">
              הכל →
            </Link>
          </div>
          {stats.recentOrders.length === 0 ? (
            <p className="text-sm text-[#9a9184]">אין הזמנות עדיין</p>
          ) : (
            <ul className="divide-y divide-black/5">
              {stats.recentOrders.map((o) => (
                <li key={o.id} className="flex items-center justify-between py-3">
                  <div>
                    <p className="text-sm font-medium">{o.orderNumber}</p>
                    <p className="text-xs text-[#9a9184]">{o.customerName}</p>
                  </div>
                  <div className="text-end">
                    <p className="text-sm">{formatPrice(o.total, "he")}</p>
                    <p className="text-xs text-[#9a9184]">{o.status}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded border border-black/8 bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-sm font-medium">מוצרים נמכרים</h2>
          {stats.topProducts.length === 0 ? (
            <p className="text-sm text-[#9a9184]">אין נתונים עדיין</p>
          ) : (
            <ul className="space-y-3">
              {stats.topProducts.map(({ product, quantity }) =>
                product ? (
                  <li key={product.id} className="flex justify-between text-sm">
                    <span>{product.nameHe}</span>
                    <span className="text-[#9a9184]">{quantity} יח׳</span>
                  </li>
                ) : null,
              )}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
