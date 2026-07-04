import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getProductBySlug, getRelatedProducts } from "@/lib/db/catalog";
import { buildPageMetadata } from "@/lib/seo";
import { ProductDetail } from "@/components/product/ProductDetail";

export async function generateStaticParams() {
  const { getProducts } = await import("@/lib/db/catalog");
  const products = await getProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const related = await getRelatedProducts(product.category, product.slug);

  return <ProductDetail product={product} related={related} />;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale = isLocale(raw) ? raw : "he";
  const product = await getProductBySlug(slug);
  if (!product) return { title: "SHIRAZ" };

  const name = product.name[locale];
  const description = product.material[locale];

  return buildPageMetadata({
    locale,
    title: `${name} | SHIRAZ`,
    description: `${name} — ${description}`,
    path: `/product/${slug}`,
  });
}
