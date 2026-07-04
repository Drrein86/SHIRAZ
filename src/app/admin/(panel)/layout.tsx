import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { logoutAdmin } from "@/app/admin/actions";

export default async function AdminPanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  let ownerName = "בעל/ת החנות";
  try {
    const user = await prisma.adminUser.findUnique({
      where: { email: session.email },
      select: { name: true },
    });
    if (user?.name) ownerName = user.name;
  } catch {
    /* fallback */
  }

  return (
    <div className="flex min-h-screen bg-[#f8f7f4] text-[#14110d]">
      <AdminSidebar
        email={session.email}
        ownerName={ownerName}
        logoutAction={logoutAdmin}
      />
      <main className="flex-1 overflow-auto p-6 md:p-8">{children}</main>
    </div>
  );
}
