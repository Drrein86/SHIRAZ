"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useI18n, localePath } from "@/i18n/provider";
import { heroImage } from "@/lib/data";
import { mediaUrl } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";

export function HeroSection({
  content,
}: {
  content?: {
    title1: string;
    title2: string;
    subtitle: string;
    cta: string;
    image: string;
    eyebrow?: string;
    scroll?: string;
  };
}) {
  const { locale, t } = useI18n();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.3]);

  return (
    <section ref={ref} className="relative h-[92vh] min-h-[32rem] overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <Image
          src={mediaUrl(content?.image ?? heroImage, { w: 1920, h: 1080, q: 85 })}
          alt="SHIRAZ hero"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_20%]"
        />
      </motion.div>
      <div className="lux-vignette absolute inset-0 bg-ink/20" />

      <motion.div
        style={{ opacity }}
        className="relative flex h-full flex-col items-center justify-center text-center text-ivory"
      >
        <Container>
          <FadeIn>
            <p className="mb-4 text-[0.65rem] uppercase tracking-luxury text-ivory/80">
              {content?.eyebrow ?? t.hero.eyebrow}
            </p>
            <h1 className="font-display text-4xl font-light leading-tight tracking-wide md:text-6xl lg:text-7xl">
              {content?.title1 ?? t.hero.titleLine1}
              <br />
              <span className="font-serif italic">
                {content?.title2 ?? t.hero.titleLine2}
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-ivory/80 md:text-base">
              {content?.subtitle ?? t.hero.subtitle}
            </p>
            <div className="mt-10">
              <Button
                href={localePath(locale, "/collections")}
                variant="outline"
                size="lg"
                className="border-ivory text-ivory hover:bg-ivory hover:text-ink"
              >
                {content?.cta ?? t.hero.cta}
              </Button>
            </div>
          </FadeIn>
        </Container>
      </motion.div>

      <div className="absolute bottom-8 start-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-ivory/60">
        <span className="text-[0.6rem] uppercase tracking-luxury">{content?.scroll ?? t.hero.scroll}</span>
        <ChevronDown className="h-4 w-4 animate-bounce" strokeWidth={1.25} />
      </div>
    </section>
  );
}
