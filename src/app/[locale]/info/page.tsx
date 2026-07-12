import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";
import { getSiteContentMap } from "@/lib/db/content";
import { buildPageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";

const sections = ["shipping", "warranty", "care", "faq"] as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : "he";
  return buildPageMetadata({
    locale,
    title: locale === "he" ? "מידע ושירות | SHIRAZ" : "Info & Service | SHIRAZ",
    description:
      locale === "he"
        ? "איסוף מהחנות, אחריות, טיפול בתכשיטים ושאלות נפוצות."
        : "Store pickup, warranty, jewelry care, and FAQ.",
    path: "/info",
  });
}

export default async function InfoPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;

  const keys = sections.flatMap((s) => [`info.${s}.title`, `info.${s}.body`]);
  const content = await getSiteContentMap(keys, locale);

  return (
    <Container className="py-12 md:py-20">
      <h1 className="font-serif text-3xl font-light text-ink md:text-4xl">
        {locale === "he" ? "מידע ושירות" : "Info & Service"}
      </h1>
      <p className="mt-4 max-w-2xl text-sm text-mocha">
        {locale === "he"
          ? "כל מה שצריך לדעת לפני ואחרי הרכישה."
          : "Everything you need to know before and after your purchase."}
      </p>

      <div className="mt-12 space-y-12">
        {sections.map((section) => (
          <section key={section} id={section} className="scroll-mt-24 border-t border-stone/15 pt-10">
            <h2 className="font-serif text-2xl font-light text-ink">
              {content[`info.${section}.title`]}
            </h2>
            <p className="mt-4 max-w-2xl whitespace-pre-line text-sm leading-relaxed text-mocha md:text-base">
              {content[`info.${section}.body`]}
            </p>
          </section>
        ))}
      </div>
    </Container>
  );
}
