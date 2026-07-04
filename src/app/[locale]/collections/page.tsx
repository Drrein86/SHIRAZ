import Link from "next/link";
import Image from "next/image";
import { isLocale, type Locale } from "@/i18n/config";
import { getCategories } from "@/lib/db/catalog";
import { unsplash } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export default async function CollectionsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = (isLocale(raw) ? raw : "he") as Locale;
  const categories = await getCategories();

  return (
    <Container className="py-12 md:py-16">
      <SectionHeading
        eyebrow="Collections"
        title={locale === "he" ? "כל הקולקציות" : "All Collections"}
        subtitle={
          locale === "he"
            ? "גלו את העולם של SHIRAZ"
            : "Discover the world of SHIRAZ"
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => (
          <Link
            key={cat.slug}
            href={`/${locale}/collections/${cat.slug}`}
            className="group relative aspect-[4/5] overflow-hidden bg-cream"
          >
            <Image
              src={unsplash(cat.image, { w: 800, h: 1000 })}
              alt={cat.name[locale]}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition-transform duration-700 ease-[var(--ease-lux)] group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-ink/20 transition-colors group-hover:bg-ink/35" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-center">
              <h2 className="font-serif text-2xl text-ivory">{cat.name[locale]}</h2>
              <p className="mt-1 text-[0.65rem] uppercase tracking-luxury text-ivory/80">
                {cat.count} {locale === "he" ? "פריטים" : "pieces"}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </Container>
  );
}
