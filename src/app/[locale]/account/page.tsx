import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { getOrdersByUser } from "@/lib/db/orders";
import { AccountDashboard } from "@/components/account/AccountDashboard";

export default async function AccountPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = raw === "en" ? "en" : "he";
  const session = await auth();

  if (!session?.user) {
    redirect(`/${locale}/login`);
  }

  const orders = session.user.id
    ? await getOrdersByUser(session.user.id).catch(() => [])
    : [];

  return (
    <AccountDashboard
      userName={session.user.name ?? ""}
      userEmail={session.user.email ?? ""}
      orders={orders.map((o) => ({
        orderNumber: o.orderNumber,
        total: o.total,
        status: o.status,
        paymentStatus: o.paymentStatus,
        date: o.createdAt.toISOString(),
        itemCount: o.items.length,
      }))}
    />
  );
}
