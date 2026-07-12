import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getArticleBySlug, getArticles } from "@/lib/db/catalog";
import { mediaUrl } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export async function generateStaticParams() {
  const articles = await getArticles();
  return articles.map((a) => ({ slug: a.slug }));
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = await getDictionary(locale);
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  const all = await getArticles();
  const others = all.filter((a) => a.slug !== slug).slice(0, 2);

  return (
    <article>
      <div className="relative h-[45vh] min-h-[18rem] overflow-hidden">
        <Image
          src={mediaUrl(article.image, { w: 1920, h: 800 })}
          alt={article.title[locale]}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="lux-vignette absolute inset-0" />
      </div>

      <Container className="py-12 md:py-16">
        <p className="text-[0.65rem] uppercase tracking-luxury text-gold">
          {article.category[locale]} ·{" "}
          {new Date(article.date).toLocaleDateString(locale === "he" ? "he-IL" : "en-US")}
        </p>
        <h1 className="mt-4 max-w-3xl font-serif text-3xl font-light text-ink md:text-5xl">
          {article.title[locale]}
        </h1>

        <div className="mx-auto mt-10 max-w-2xl space-y-5 text-sm leading-relaxed text-mocha md:text-base">
          <p>{article.excerpt[locale]}</p>
          {(article.content?.[locale] ?? "")
            .split("\n\n")
            .filter(Boolean)
            .map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
        </div>

        {others.length > 0 && (
          <section className="mt-16 border-t border-stone/15 pt-12">
            <h2 className="mb-8 font-serif text-2xl font-light text-ink">
              {locale === "he" ? "מאמרים נוספים" : "More Articles"}
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              {others.map((a) => (
                <Link
                  key={a.slug}
                  href={`/${locale}/journal/${a.slug}`}
                  className="group flex gap-4"
                >
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden bg-cream">
                    <Image
                      src={mediaUrl(a.image, { w: 160, h: 160 })}
                      alt={a.title[locale]}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg text-ink transition-colors group-hover:text-gold">
                      {a.title[locale]}
                    </h3>
                    <p className="mt-1 text-xs text-mocha line-clamp-2">
                      {a.excerpt[locale]}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        <div className="mt-10">
          <Button href={`/${locale}/journal`} variant="outline">
            {t.journal.cta}
          </Button>
        </div>
      </Container>
    </article>
  );
}
