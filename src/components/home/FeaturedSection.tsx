"use client";

import { useI18n, localePath } from "@/i18n/provider";
import type { Product } from "@/lib/data";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { ProductCard } from "@/components/product/ProductCard";
import type { SectionHeadings } from "@/components/home/CategoriesSection";

export function FeaturedSection({
  products,
  headings,
  cta,
}: {
  products: Product[];
  headings?: SectionHeadings;
  cta?: string;
}) {
  const { locale, t } = useI18n();
  const display = products.slice(0, 6);

  return (
    <section className="py-16 md:py-24">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow={headings?.eyebrow ?? t.featured.eyebrow}
            title={headings?.title ?? t.featured.title}
            subtitle={headings?.subtitle ?? t.featured.subtitle}
          />
        </FadeIn>

        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:gap-x-6">
          {display.map((product, i) => (
            <FadeIn key={product.slug} delay={i * 0.05}>
              <ProductCard product={product} />
            </FadeIn>
          ))}
        </div>

        <FadeIn className="mt-12 text-center">
          <Button href={localePath(locale, "/shop")} variant="outline">
            {cta ?? t.featured.cta}
          </Button>
        </FadeIn>
      </Container>
    </section>
  );
}
