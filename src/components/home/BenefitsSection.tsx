"use client";

import { Gem, Shield, Hand, Droplets, Award } from "lucide-react";
import { useI18n } from "@/i18n/provider";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";

const icons = [Gem, Award, Hand, Shield, Droplets];
const keys = ["gold", "silver", "handmade", "warranty", "waterResistant"] as const;

export type BenefitsContent = Record<(typeof keys)[number], string>;

export function BenefitsSection({ content }: { content?: BenefitsContent }) {
  const { t } = useI18n();

  return (
    <section className="border-y border-stone/15 bg-ivory py-12 md:py-14">
      <Container>
        <div className="grid grid-cols-2 gap-8 md:grid-cols-5 md:gap-4">
          {keys.map((key, i) => {
            const Icon = icons[i];
            return (
              <FadeIn key={key} delay={i * 0.05} className="flex flex-col items-center text-center">
                <Icon className="mb-3 h-6 w-6 text-gold" strokeWidth={1} />
                <span className="text-[0.65rem] uppercase tracking-luxury text-ink">
                  {content?.[key] || t.benefits[key]}
                </span>
              </FadeIn>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
