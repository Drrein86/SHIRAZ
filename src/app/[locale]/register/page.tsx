import { redirect } from "next/navigation";
import { isLocale } from "@/i18n/config";

export default async function RegisterPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : "he";
  redirect(`/${locale}/login`);
}
