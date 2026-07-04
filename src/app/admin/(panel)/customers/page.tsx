import Link from "next/link";
import { getCustomers } from "@/lib/db/customers";
import { formatPrice } from "@/lib/utils";

export default async function AdminCustomersPage() {
  const customers = await getCustomers().catch(() => []);

  return (
    <div>
      <h1 className="font-serif text-2xl">לקוחות</h1>
      <p className="mt-1 text-sm text-[#6f6557]">{customers.length} לקוחות רשומים</p>

      <div className="mt-6 overflow-x-auto rounded border border-black/8 bg-white shadow-sm">
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="border-b border-black/5 text-start text-xs uppercase tracking-wider text-[#9a9184]">
              <th className="px-4 py-3">שם</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">טלפון</th>
              <th className="px-4 py-3">הזמנות</th>
              <th className="px-4 py-3">הצטרפות</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {customers.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-[#9a9184]">
                  אין לקוחות רשומים עדיין
                </td>
              </tr>
            ) : (
              customers.map((c) => (
                <tr key={c.id} className="border-b border-black/5 hover:bg-[#f8f7f4]">
                  <td className="px-4 py-3 font-medium">{c.name ?? "—"}</td>
                  <td className="px-4 py-3 text-[#9a9184]">{c.email}</td>
                  <td className="px-4 py-3">{c.phone ?? "—"}</td>
                  <td className="px-4 py-3">{c._count.orders}</td>
                  <td className="px-4 py-3 text-[#9a9184]">
                    {new Date(c.createdAt).toLocaleDateString("he-IL")}
                  </td>
                  <td className="px-4 py-3">
                    <Link href={`/admin/customers/${c.id}`} className="text-[#b4915c] hover:underline">
                      פרטים
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
