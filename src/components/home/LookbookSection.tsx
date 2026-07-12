"use client";

import Image from "next/image";
import { useI18n } from "@/i18n/provider";
import type { LookbookItem } from "@/lib/data";
import { mediaUrl, cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/FadeIn";
import type { SectionHeadings } from "@/components/home/CategoriesSection";

export function LookbookSection({
  items,
  headings,
}: {
  items: LookbookItem[];
  headings?: SectionHeadings;
}) {
  const { t } = useI18n();

  return (
    <section className="bg-cream py-16 md:py-24">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow={headings?.eyebrow ?? t.lookbook.eyebrow}
            title={headings?.title ?? t.lookbook.title}
            subtitle={headings?.subtitle ?? t.lookbook.subtitle}
          />
        </FadeIn>

        <div className="columns-2 gap-3 md:columns-3 md:gap-4">
          {items.map((item, i) => (
            <FadeIn key={item.id} delay={i * 0.04} className="mb-3 break-inside-avoid md:mb-4">
              <div
                className={cn(
                  "group relative overflow-hidden bg-sand",
                  item.span === "tall" ? "aspect-[3/5]" : item.span === "wide" ? "aspect-[16/9]" : "aspect-square",
                )}
              >
                <Image
                  src={mediaUrl(item.image, { w: 800 })}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-[var(--ease-lux)] group-hover:scale-105"
                />
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
