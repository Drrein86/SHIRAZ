import Image from "next/image";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getSiteContentMap } from "@/lib/db/content";
import { unsplash } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BenefitsSection } from "@/components/home/BenefitsSection";

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = (isLocale(raw) ? raw : "he") as Locale;
  const t = await getDictionary(locale);

  const cms = await getSiteContentMap(
    [
      "about.paragraph1",
      "about.paragraph2",
      "about.value1.title",
      "about.value1.body",
      "about.value2.title",
      "about.value2.body",
      "about.value3.title",
      "about.value3.body",
      "about.image",
      "about.eyebrow",
      "about.title",
      "about.subtitle",
      "benefits.gold",
      "benefits.silver",
      "benefits.handmade",
      "benefits.warranty",
      "benefits.waterResistant",
    ],
    locale,
  );

  const values = [
    { title: cms["about.value1.title"], body: cms["about.value1.body"] },
    { title: cms["about.value2.title"], body: cms["about.value2.body"] },
    { title: cms["about.value3.title"], body: cms["about.value3.body"] },
  ];

  return (
    <>
      <section className="relative h-[50vh] min-h-[20rem] overflow-hidden">
        <Image
          src={unsplash(cms["about.image"], { w: 1920, h: 800 })}
          alt={cms["about.title"] || t.story.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="lux-vignette absolute inset-0 flex items-center justify-center">
          <h1 className="font-serif text-4xl font-light text-ivory md:text-5xl">
            {t.nav.about}
          </h1>
        </div>
      </section>

      <Container className="py-16 md:py-24">
        <SectionHeading
          eyebrow={cms["about.eyebrow"] || t.story.eyebrow}
          title={cms["about.title"] || t.story.title}
          subtitle={cms["about.subtitle"] || t.story.body}
        />

        <div className="mx-auto max-w-3xl space-y-6 text-sm leading-relaxed text-mocha md:text-base">
          <p>{cms["about.paragraph1"]}</p>
          <p>{cms["about.paragraph2"]}</p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {values.map((v) => (
            <div key={v.title} className="border border-stone/15 bg-cream p-8 text-center">
              <h3 className="font-serif text-xl text-ink">{v.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-mocha">{v.body}</p>
            </div>
          ))}
        </div>
      </Container>

      <BenefitsSection
        content={{
          gold: cms["benefits.gold"],
          silver: cms["benefits.silver"],
          handmade: cms["benefits.handmade"],
          warranty: cms["benefits.warranty"],
          waterResistant: cms["benefits.waterResistant"],
        }}
      />
    </>
  );
}
