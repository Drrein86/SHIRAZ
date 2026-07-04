"use client";

import Image from "next/image";
import { useI18n } from "@/i18n/provider";
import { heroImage } from "@/lib/data";
import { unsplash } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";

export default function PiercingPage() {
  const { locale, t } = useI18n();

  return (
    <>
      <section className="relative h-[60vh] min-h-[24rem] overflow-hidden">
        <Image
          src={unsplash(heroImage, { w: 1920, h: 900 })}
          alt={t.nav.piercing}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="lux-vignette absolute inset-0 bg-ink/30" />
        <div className="relative flex h-full items-center justify-center text-center text-ivory">
          <FadeIn>
            <h1 className="font-serif text-4xl font-light md:text-5xl">
              {t.nav.piercing}
            </h1>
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
              {locale === "he"
                ? "כל חור — פרק בסיפור שלך"
                : "Every piercing — a chapter in your story"}
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-mocha md:text-base">
              {locale === "he"
                ? "ב-SHIRAZ, אנחנו מציעים חוויית פירסינג מקצועית ומפנקת. הצוות שלנו מלווה אתכן בכל שלב — מייעוץ אישי, בחירת תכשיטים ועד טיפול מושלם."
                : "At SHIRAZ, we offer a professional and luxurious piercing experience. Our team guides you through every step — from personal consultation and jewelry selection to perfect aftercare."}
            </p>
            <div className="mt-10">
              <Button
                href="https://wa.me/972300000000"
                variant="solid"
                size="lg"
              >
                {locale === "he" ? "קביעת תור" : "Book Appointment"}
              </Button>
            </div>
          </FadeIn>
        </div>
      </Container>
    </>
  );
}
