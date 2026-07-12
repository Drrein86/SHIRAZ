"use client";

import Link from "next/link";
import { Package, Heart, LogOut } from "lucide-react";
import { signOut } from "next-auth/react";
import { useI18n, localePath } from "@/i18n/provider";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { formatPrice } from "@/lib/utils";

type OrderSummary = {
  orderNumber: string;
  total: number;
  status: string;
  paymentStatus: string;
  date: string;
  itemCount: number;
};

function statusLabel(status: string, locale: "he" | "en"): string {
  const labels: Record<string, { he: string; en: string }> = {
    PENDING: { he: "ממתין", en: "Pending" },
    PAID: { he: "שולם", en: "Paid" },
    PROCESSING: { he: "בהכנה", en: "Processing" },
    SHIPPED: { he: "נשלח", en: "Shipped" },
    DELIVERED: { he: "נמסר", en: "Delivered" },
    CANCELLED: { he: "בוטל", en: "Cancelled" },
  };
  return labels[status]?.[locale] ?? status;
}

export function AccountDashboard({
  userName,
  userEmail,
  orders,
}: {
  userName: string;
  userEmail: string;
  orders: OrderSummary[];
}) {
  const { locale, t } = useI18n();
  const lp = (path: string) => localePath(locale, path);

  return (
    <Container className="py-12 md:py-16">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-light text-ink">{t.common.account}</h1>
          <p className="mt-2 text-sm text-mocha">
            {locale === "he" ? `שלום, ${userName}` : `Hello, ${userName}`}
          </p>
          <p className="text-xs text-stone">{userEmail}</p>
        </div>
        <button
          type="button"
          onClick={() => signOut({ callbackUrl: lp("/") })}
          className="flex items-center gap-2 text-xs text-mocha hover:text-ink"
        >
          <LogOut className="h-4 w-4" strokeWidth={1.25} />
          {locale === "he" ? "יציאה" : "Sign Out"}
        </button>
      </div>

      <div className="mt-10 grid gap-3 sm:grid-cols-2">
        <Link
          href={lp("/wishlist")}
          className="flex items-center gap-4 border border-stone/15 bg-cream p-6 transition-colors hover:border-gold"
        >
          <Heart className="h-5 w-5 text-gold" strokeWidth={1.25} />
          <span className="text-sm text-ink">{t.common.wishlist}</span>
        </Link>
        <Link
          href={lp("/shop")}
          className="flex items-center gap-4 border border-stone/15 bg-cream p-6 transition-colors hover:border-gold"
        >
          <Package className="h-5 w-5 text-gold" strokeWidth={1.25} />
          <span className="text-sm text-ink">
            {locale === "he" ? "המשיכי לקנות" : "Continue Shopping"}
          </span>
        </Link>
      </div>

      <section className="mt-12">
        <h2 className="mb-6 font-serif text-xl text-ink">
          {locale === "he" ? "ההזמנות שלי" : "My Orders"}
        </h2>

        {orders.length === 0 ? (
          <p className="text-sm text-mocha">
            {locale === "he" ? "עדיין אין הזמנות" : "No orders yet"}
          </p>
        ) : (
          <ul className="divide-y divide-stone/15 border border-stone/15 bg-cream">
            {orders.map((o) => (
              <li key={o.orderNumber} className="flex flex-wrap items-center justify-between gap-4 px-5 py-4">
                <div>
                  <p className="font-medium text-ink">{o.orderNumber}</p>
                  <p className="text-xs text-mocha">
                    {new Date(o.date).toLocaleDateString(locale === "he" ? "he-IL" : "en-US")}
                    {" · "}
                    {o.itemCount} {locale === "he" ? "פריטים" : "items"}
                  </p>
                </div>
                <div className="text-end">
                  <p className="text-sm">{formatPrice(o.total, locale)}</p>
                  <p className="text-xs text-gold">{statusLabel(o.paymentStatus, locale)}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </Container>
  );
}
