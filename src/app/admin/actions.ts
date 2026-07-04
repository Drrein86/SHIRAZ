"use server";

import { redirect } from "next/navigation";
import {
  verifyAdminCredentials,
  createAdminSession,
  destroyAdminSession,
} from "@/lib/admin-auth";

export type LoginState = {
  error?: string;
  success?: boolean;
};

export async function loginAdmin(
  _prev: LoginState | null,
  formData: FormData,
): Promise<LoginState> {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "נא למלא אימייל וסיסמה" };
  }

  const valid = await verifyAdminCredentials(email, password);
  if (!valid) {
    return { error: "אימייל או סיסמה שגויים" };
  }

  await createAdminSession(email);
  return { success: true };
}

export async function logoutAdmin() {
  await destroyAdminSession();
  redirect("/admin/login");
}
