"use client";

import Link from "next/link";
import Image from "next/image";
import { useI18n, localePath } from "@/i18n/provider";
import type { Article } from "@/lib/data";
import { mediaUrl } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import type { SectionHeadings } from "@/components/home/CategoriesSection";

export type JournalContent = SectionHeadings & {
  cta: string;
  readArticle: string;
};

export function JournalSection({
  articles,
  content,
}: {
  articles: Article[];
  content?: JournalContent;
}) {
  const { locale, t } = useI18n();
  const lp = (path: string) => localePath(locale, path);
  const featured = articles.slice(0, 3);

  return (
    <section className="bg-ivory py-16 md:py-24">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow={content?.eyebrow ?? t.journal.eyebrow}
            title={content?.title ?? t.journal.title}
            subtitle={content?.subtitle ?? t.journal.subtitle}
          />
        </FadeIn>

        <div className="grid gap-8 md:grid-cols-3">
          {featured.map((article, i) => (
            <FadeIn key={article.slug} delay={i * 0.08}>
              <article className="group">
                <Link href={lp(`/journal/${article.slug}`)} className="block">
                  <div className="relative aspect-[4/3] overflow-hidden bg-cream">
                    <Image
                      src={mediaUrl(article.image, { w: 800, h: 600 })}
                      alt={article.title[locale]}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-[var(--ease-lux)] group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-4 text-[0.6rem] uppercase tracking-luxury text-gold">
                    {article.category[locale]}
                  </p>
                  <h3 className="mt-2 font-serif text-xl font-light text-ink transition-colors group-hover:text-gold">
                    {article.title[locale]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-mocha line-clamp-2">
                    {article.excerpt[locale]}
                  </p>
                  <span className="mt-4 inline-block text-[0.65rem] uppercase tracking-luxury text-ink underline-offset-4 transition-all group-hover:text-gold group-hover:underline">
                    {content?.readArticle ?? t.journal.readArticle}
                  </span>
                </Link>
              </article>
            </FadeIn>
          ))}
        </div>

        <FadeIn className="mt-12 text-center">
          <Button href={lp("/journal")} variant="outline">
            {content?.cta ?? t.journal.cta}
          </Button>
        </FadeIn>
      </Container>
    </section>
  );
}
