import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getProductsByCategory, getCategories } from "@/lib/db/catalog";
import { ShopContent } from "@/components/shop/ShopContent";

export async function generateStaticParams() {
  const categories = await getCategories();
  return categories.map((c) => ({ slug: c.slug }));
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { slug } = await params;
  const categories = await getCategories();
  if (!categories.find((c) => c.slug === slug)) notFound();

  const products = await getProductsByCategory(slug);
  return <ShopContent products={products} categories={categories} categorySlug={slug} />;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale = isLocale(raw) ? raw : "he";
  const categories = await getCategories();
  const category = categories.find((c) => c.slug === slug);
  return {
    title: category ? `${category.name[locale]} | SHIRAZ` : "SHIRAZ",
  };
}
