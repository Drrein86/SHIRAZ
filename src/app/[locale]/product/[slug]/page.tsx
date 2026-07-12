import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";
import { getProductBySlug, getRelatedProducts } from "@/lib/db/catalog";
import { getSiteContentMap } from "@/lib/db/content";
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
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;

  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const [related, infoCms] = await Promise.all([
    getRelatedProducts(product.category, product.slug),
    getSiteContentMap(["info.shipping.body", "info.care.body"], locale),
  ]);

  return (
    <ProductDetail
      product={product}
      related={related}
      infoTexts={{
        shipping: infoCms["info.shipping.body"],
        care: infoCms["info.care.body"],
      }}
    />
  );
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
  const description =
    product.description?.[locale]?.trim() ||
    `${name} — ${product.material[locale]}`;

  return buildPageMetadata({
    locale,
    title: `${name} | SHIRAZ`,
    description,
    path: `/product/${slug}`,
  });
}
