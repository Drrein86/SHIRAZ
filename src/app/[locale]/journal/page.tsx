import Link from "next/link";
import Image from "next/image";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getArticles } from "@/lib/db/catalog";
import { unsplash } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export default async function JournalPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = (isLocale(raw) ? raw : "he") as Locale;
  const t = await getDictionary(locale);
  const articles = await getArticles();

  return (
    <Container className="py-12 md:py-16">
      <SectionHeading
        eyebrow={t.journal.eyebrow}
        title={t.journal.title}
        subtitle={t.journal.subtitle}
      />

      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <article key={article.slug} className="group">
            <Link href={`/${locale}/journal/${article.slug}`} className="block">
              <div className="relative aspect-[4/3] overflow-hidden bg-cream">
                <Image
                  src={unsplash(article.image, { w: 800, h: 600 })}
                  alt={article.title[locale]}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-[var(--ease-lux)] group-hover:scale-105"
                />
              </div>
              <p className="mt-4 text-[0.6rem] uppercase tracking-luxury text-gold">
                {article.category[locale]} · {article.readingMinutes}{" "}
                {locale === "he" ? "דק׳" : "min"}
              </p>
              <h2 className="mt-2 font-serif text-xl font-light text-ink transition-colors group-hover:text-gold md:text-2xl">
                {article.title[locale]}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-mocha">
                {article.excerpt[locale]}
              </p>
            </Link>
          </article>
        ))}
      </div>
    </Container>
  );
}
