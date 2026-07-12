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
  const content = await getSiteContentMap(["legal.privacy.title"], locale);
  return buildPageMetadata({
    locale,
    title: `${content["legal.privacy.title"]} | SHIRAZ`,
    description: locale === "he" ? "מדיניות הפרטיות של SHIRAZ" : "SHIRAZ privacy policy",
    path: "/privacy",
  });
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const content = await getSiteContentMap(["legal.privacy.title", "legal.privacy.body"], locale);

  return (
    <Container className="py-12 md:py-20">
      <h1 className="font-serif text-3xl font-light text-ink md:text-4xl">
        {content["legal.privacy.title"]}
      </h1>
      <p className="mt-8 max-w-2xl whitespace-pre-line text-sm leading-relaxed text-mocha md:text-base">
        {content["legal.privacy.body"]}
      </p>
    </Container>
  );
}
