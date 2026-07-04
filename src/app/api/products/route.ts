import { NextResponse } from "next/server";
import { getProducts, getProductBySlug, getProductsByCategory } from "@/lib/db/catalog";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug");
  const category = searchParams.get("category");

  if (slug) {
    const product = await getProductBySlug(slug);
    if (!product) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(product);
  }

  if (category) {
    const products = await getProductsByCategory(category);
    return NextResponse.json(products);
  }

  const products = await getProducts();
  return NextResponse.json(products);
}
