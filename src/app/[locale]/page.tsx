import type { Metadata } from "next";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import {
  getFeaturedProducts,
  getCategories,
  getArticles,
} from "@/lib/db/catalog";
import { getSiteContentMap, getLookbookItems } from "@/lib/db/content";
import { HeroSection } from "@/components/home/HeroSection";
import { CategoriesSection } from "@/components/home/CategoriesSection";
import { StorySection } from "@/components/home/StorySection";
import { BenefitsSection } from "@/components/home/BenefitsSection";
import { FeaturedSection } from "@/components/home/FeaturedSection";
import { LookbookSection } from "@/components/home/LookbookSection";
import { StoreSection } from "@/components/home/StoreSection";
import { JournalSection } from "@/components/home/JournalSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";

const HOMEPAGE_KEYS = [
  "hero.title1",
  "hero.title2",
  "hero.subtitle",
  "hero.cta",
  "hero.image",
  "hero.eyebrow",
  "hero.scroll",
  "story.eyebrow",
  "story.title",
  "story.body",
  "story.cta",
  "story.image",
  "categories.title",
  "categories.subtitle",
  "benefits.gold",
  "benefits.silver",
  "benefits.handmade",
  "benefits.warranty",
  "benefits.waterResistant",
  "featured.eyebrow",
  "featured.title",
  "featured.subtitle",
  "featured.cta",
  "lookbook.eyebrow",
  "lookbook.title",
  "lookbook.subtitle",
  "store.eyebrow",
  "store.title",
  "store.address",
  "store.phone",
  "store.phoneLabel",
  "store.hoursLabel",
  "store.hours.week",
  "store.hours.fri",
  "store.directions",
  "store.whatsapp",
  "store.whatsappLabel",
  "store.mapQuery",
  "journal.eyebrow",
  "journal.title",
  "journal.subtitle",
  "journal.cta",
  "journal.readArticle",
  "newsletter.eyebrow",
  "newsletter.title",
  "newsletter.subtitle",
  "newsletter.placeholder",
  "newsletter.cta",
  "newsletter.success",
  "meta.title",
  "meta.description",
] as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : "he";
  const t = await getDictionary(locale);
  const meta = await getSiteContentMap(["meta.title", "meta.description"], locale as Locale);
  return {
    title: meta["meta.title"] || t.meta.title,
    description: meta["meta.description"] || t.meta.description,
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = (isLocale(raw) ? raw : "he") as Locale;

  const [featured, categories, articles, cms, lookbook] = await Promise.all([
    getFeaturedProducts(),
    getCategories(),
    getArticles(),
    getSiteContentMap([...HOMEPAGE_KEYS], locale),
    getLookbookItems(),
  ]);

  return (
    <>
      <HeroSection
        content={{
          title1: cms["hero.title1"],
          title2: cms["hero.title2"],
          subtitle: cms["hero.subtitle"],
          cta: cms["hero.cta"],
          image: cms["hero.image"],
          eyebrow: cms["hero.eyebrow"],
          scroll: cms["hero.scroll"],
        }}
      />
      <CategoriesSection
        categories={categories}
        headings={{
          eyebrow: cms["categories.title"],
          title: cms["categories.title"],
          subtitle: cms["categories.subtitle"],
        }}
      />
      <StorySection
        content={{
          eyebrow: cms["story.eyebrow"],
          title: cms["story.title"],
          body: cms["story.body"],
          cta: cms["story.cta"],
          image: cms["story.image"],
        }}
      />
      <BenefitsSection
        content={{
          gold: cms["benefits.gold"],
          silver: cms["benefits.silver"],
          handmade: cms["benefits.handmade"],
          warranty: cms["benefits.warranty"],
          waterResistant: cms["benefits.waterResistant"],
        }}
      />
      <FeaturedSection
        products={featured}
        headings={{
          eyebrow: cms["featured.eyebrow"],
          title: cms["featured.title"],
          subtitle: cms["featured.subtitle"],
        }}
        cta={cms["featured.cta"]}
      />
      <LookbookSection
        items={lookbook}
        headings={{
          eyebrow: cms["lookbook.eyebrow"],
          title: cms["lookbook.title"],
          subtitle: cms["lookbook.subtitle"],
        }}
      />
      <StoreSection
        store={{
          eyebrow: cms["store.eyebrow"],
          title: cms["store.title"],
          address: cms["store.address"],
          phone: cms["store.phone"],
          phoneLabel: cms["store.phoneLabel"],
          hoursLabel: cms["store.hoursLabel"],
          hoursWeek: cms["store.hours.week"],
          hoursFri: cms["store.hours.fri"],
          directions: cms["store.directions"],
          whatsapp: cms["store.whatsapp"],
          whatsappLabel: cms["store.whatsappLabel"],
          mapQuery: cms["store.mapQuery"] || cms["store.address"],
        }}
      />
      <JournalSection
        articles={articles}
        content={{
          eyebrow: cms["journal.eyebrow"],
          title: cms["journal.title"],
          subtitle: cms["journal.subtitle"],
          cta: cms["journal.cta"],
          readArticle: cms["journal.readArticle"],
        }}
      />
      <NewsletterSection
        content={{
          eyebrow: cms["newsletter.eyebrow"],
          title: cms["newsletter.title"],
          subtitle: cms["newsletter.subtitle"],
          placeholder: cms["newsletter.placeholder"],
          cta: cms["newsletter.cta"],
          success: cms["newsletter.success"],
        }}
      />
    </>
  );
}
