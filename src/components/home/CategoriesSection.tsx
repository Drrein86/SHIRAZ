"use client";

import Link from "next/link";
import Image from "next/image";
import { useI18n, localePath } from "@/i18n/provider";
import type { Category } from "@/lib/data";
import { mediaUrl } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/FadeIn";

export type SectionHeadings = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
};

export function CategoriesSection({
  categories,
  headings,
}: {
  categories: Category[];
  headings?: SectionHeadings;
}) {
  const { locale, t } = useI18n();
  const lp = (path: string) => localePath(locale, path);

  return (
    <section className="bg-cream py-16 md:py-24">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow={headings?.eyebrow ?? headings?.title ?? t.categories.title}
            title={headings?.subtitle ?? headings?.title ?? t.categories.subtitle}
          />
        </FadeIn>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5 lg:gap-4">
          {categories.map((cat, i) => (
            <FadeIn key={cat.slug} delay={i * 0.06}>
              <Link
                href={lp(`/collections/${cat.slug}`)}
                className="group relative block aspect-square overflow-hidden bg-sand"
              >
                <Image
                  src={mediaUrl(cat.image, { w: 600, h: 600 })}
                  alt={cat.name[locale]}
                  fill
                  sizes="(max-width: 768px) 50vw, 20vw"
                  className="object-cover transition-transform duration-700 ease-[var(--ease-lux)] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-ink/10 transition-colors duration-500 group-hover:bg-ink/25" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-center">
                  <span className="text-[0.65rem] uppercase tracking-luxury text-ivory drop-shadow-sm">
                    {cat.name[locale]}
                  </span>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
