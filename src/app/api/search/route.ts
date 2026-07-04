import { NextResponse } from "next/server";
import { isLocale } from "@/i18n/config";
import { searchProducts } from "@/lib/db/catalog";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q") ?? "";
  const localeRaw = searchParams.get("locale") ?? "he";
  const locale = isLocale(localeRaw) ? localeRaw : "he";
  const limit = Math.min(Number(searchParams.get("limit") ?? 8), 20);

  if (q.trim().length < 2) {
    return NextResponse.json({ results: [] });
  }

  const results = (await searchProducts(q, locale)).slice(0, limit).map((p) => ({
    slug: p.slug,
    name: p.name[locale],
    category: p.category,
    price: p.price,
    image: p.image,
  }));

  return NextResponse.json({ results });
}
