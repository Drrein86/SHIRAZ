import Image from "next/image";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getSiteContentMap } from "@/lib/db/content";
import { buildPageMetadata } from "@/lib/seo";
import { mediaUrl } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : "he";
  return buildPageMetadata({
    locale,
    title: locale === "he" ? "פירסינג | SHIRAZ" : "Piercing | SHIRAZ",
    description:
      locale === "he"
        ? "סטודיו פירסינג מקצועי ומפנק ב-SHIRAZ."
        : "Professional luxury piercing studio at SHIRAZ.",
    path: "/piercing",
  });
}

export default async function PiercingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = await getDictionary(locale);

  const cms = await getSiteContentMap(
    ["piercing.title", "piercing.body", "piercing.image", "piercing.cta", "store.whatsapp"],
    locale,
  );

  return (
    <>
      <section className="relative h-[60vh] min-h-[24rem] overflow-hidden">
        <Image
          src={mediaUrl(cms["piercing.image"], { w: 1920, h: 900 })}
          alt={t.nav.piercing}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="lux-vignette absolute inset-0 bg-ink/30" />
        <div className="relative flex h-full items-center justify-center text-center text-ivory">
          <FadeIn>
            <h1 className="font-serif text-4xl font-light md:text-5xl">{t.nav.piercing}</h1>
          </FadeIn>
        </div>
      </section>

      <Container className="py-16 md:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <FadeIn>
            <p className="text-[0.65rem] uppercase tracking-luxury text-gold">
              {locale === "he" ? "סטודיו פירסינג" : "Piercing Studio"}
            </p>
            <h2 className="mt-4 font-serif text-3xl font-light text-ink md:text-4xl">
              {cms["piercing.title"]}
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-mocha md:text-base">
              {cms["piercing.body"]}
            </p>
            <div className="mt-10">
              <Button href={cms["store.whatsapp"]} variant="solid" size="lg">
                {cms["piercing.cta"]}
              </Button>
            </div>
          </FadeIn>
        </div>
      </Container>
    </>
  );
}
