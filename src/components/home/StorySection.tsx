"use client";

import Image from "next/image";
import { useI18n, localePath } from "@/i18n/provider";
import { mediaUrl } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";

export type StoryContent = {
  eyebrow: string;
  title: string;
  body: string;
  cta: string;
  image: string;
};

export function StorySection({ content }: { content: StoryContent }) {
  const { locale, t } = useI18n();

  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <FadeIn className="relative aspect-[4/5] overflow-hidden bg-cream">
            <Image
              src={mediaUrl(content.image, { w: 900, h: 1125 })}
              alt={content.title || t.story.title}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </FadeIn>

          <FadeIn delay={0.1}>
            <p className="mb-3 text-[0.65rem] uppercase tracking-luxury text-gold">
              {content.eyebrow || t.story.eyebrow}
            </p>
            <h2 className="font-serif text-3xl font-light text-ink md:text-4xl lg:text-5xl">
              {content.title || t.story.title}
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-mocha md:text-base">
              {content.body || t.story.body}
            </p>
            <div className="mt-8">
              <Button href={localePath(locale, "/about")} variant="outline">
                {content.cta || t.story.cta}
              </Button>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
