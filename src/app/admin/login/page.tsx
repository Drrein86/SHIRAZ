import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/admin-auth";
import { OwnerLoginForm, OwnerLoginFooter } from "@/components/admin/OwnerLoginForm";

export default async function OwnerLoginPage() {
  const session = await getAdminSession();
  if (session) redirect("/admin/products");

  const defaultEmail = process.env.ADMIN_EMAIL ?? "admin@shiraz.co.il";

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#14110d] px-4">
      <div className="w-full max-w-md">
        <div className="mb-10 text-center">
          <h1 className="font-serif text-3xl tracking-[0.3em] text-white">SHIRAZ</h1>
          <p className="mt-3 text-sm text-white/60">כניסת בעל/ת החנות</p>
          <p className="mt-1 text-xs text-[#b4915c]">מוצרים · הזמנות · מלאי</p>
        </div>

        <OwnerLoginForm
          defaultEmail={defaultEmail}
          showDevHint={process.env.NODE_ENV === "development"}
        />
        <OwnerLoginFooter />
      </div>
    </div>
  );
}
