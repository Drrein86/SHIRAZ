import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";
import { getSiteContentMap } from "@/lib/db/content";
import { buildPageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : "he";
  const content = await getSiteContentMap(["legal.terms.title"], locale);
  return buildPageMetadata({
    locale,
    title: `${content["legal.terms.title"]} | SHIRAZ`,
    description: locale === "he" ? "תנאי השימוש של SHIRAZ" : "SHIRAZ terms of service",
    path: "/terms",
  });
}

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const content = await getSiteContentMap(["legal.terms.title", "legal.terms.body"], locale);

  return (
    <Container className="py-12 md:py-20">
      <h1 className="font-serif text-3xl font-light text-ink md:text-4xl">
        {content["legal.terms.title"]}
      </h1>
      <p className="mt-8 max-w-2xl whitespace-pre-line text-sm leading-relaxed text-mocha md:text-base">
        {content["legal.terms.body"]}
      </p>
    </Container>
  );
}
