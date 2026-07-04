import Link from "next/link";
import { notFound } from "next/navigation";
import { getCustomerById } from "@/lib/db/customers";
import { formatPrice } from "@/lib/utils";

export default async function AdminCustomerDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const customer = await getCustomerById(id).catch(() => null);
  if (!customer) notFound();

  const totalSpent = customer.orders.reduce((sum, o) => sum + o.total, 0);

  return (
    <div>
      <Link href="/admin/customers" className="text-xs text-[#b4915c] hover:underline">
        ← חזרה ללקוחות
      </Link>

      <div className="mt-4">
        <h1 className="font-serif text-2xl">{customer.name ?? customer.email}</h1>
        <p className="mt-1 text-sm text-[#6f6557]">{customer.email}</p>
        {customer.phone && (
          <p className="text-sm text-[#9a9184]">{customer.phone}</p>
        )}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <StatCard label="הזמנות" value={String(customer.orders.length)} />
        <StatCard label="סה״כ רכישות" value={formatPrice(totalSpent, "he")} />
        <StatCard
          label="הצטרפות"
          value={new Date(customer.createdAt).toLocaleDateString("he-IL")}
        />
      </div>

      <section className="mt-10">
        <h2 className="mb-4 text-sm font-medium">היסטוריית הזמנות</h2>
        {customer.orders.length === 0 ? (
          <p className="text-sm text-[#9a9184]">אין הזמנות</p>
        ) : (
          <div className="overflow-x-auto rounded border border-black/8 bg-white shadow-sm">
            <table className="w-full min-w-[560px] text-sm">
              <thead>
                <tr className="border-b border-black/5 text-start text-xs uppercase tracking-wider text-[#9a9184]">
                  <th className="px-4 py-3">מספר</th>
                  <th className="px-4 py-3">תאריך</th>
                  <th className="px-4 py-3">סה״כ</th>
                  <th className="px-4 py-3">סטטוס</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody>
                {customer.orders.map((o) => (
                  <tr key={o.id} className="border-b border-black/5">
                    <td className="px-4 py-3 font-medium">{o.orderNumber}</td>
                    <td className="px-4 py-3 text-[#9a9184]">
                      {new Date(o.createdAt).toLocaleDateString("he-IL")}
                    </td>
                    <td className="px-4 py-3">{formatPrice(o.total, "he")}</td>
                    <td className="px-4 py-3">
                      <span className="rounded bg-black/5 px-2 py-0.5 text-xs">{o.status}</span>
                    </td>
                    <td className="px-4 py-3">
                      <Link
                        href={`/admin/orders/${o.id}`}
                        className="text-[#b4915c] hover:underline"
                      >
                        פרטים
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded border border-black/8 bg-white p-5 shadow-sm">
      <p className="text-xs uppercase tracking-wider text-[#9a9184]">{label}</p>
      <p className="mt-2 font-serif text-2xl text-[#14110d]">{value}</p>
    </div>
  );
}
