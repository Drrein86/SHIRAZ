import type { Metadata } from "next";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import {
  getFeaturedProducts,
  getCategories,
  getArticles,
} from "@/lib/db/catalog";
import { getSiteContent, getSiteContentMap } from "@/lib/db/content";
import { HeroSection } from "@/components/home/HeroSection";
import { CategoriesSection } from "@/components/home/CategoriesSection";
import { StorySection } from "@/components/home/StorySection";
import { BenefitsSection } from "@/components/home/BenefitsSection";
import { FeaturedSection } from "@/components/home/FeaturedSection";
import { LookbookSection } from "@/components/home/LookbookSection";
import { StoreSection } from "@/components/home/StoreSection";
import { JournalSection } from "@/components/home/JournalSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : "he";
  const t = await getDictionary(locale);
  return {
    title: t.meta.title,
    description: t.meta.description,
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = (isLocale(raw) ? raw : "he") as Locale;

  const [featured, categories, articles, heroContent, storyImage, storeCms] =
    await Promise.all([
      getFeaturedProducts(),
      getCategories(),
      getArticles(),
      getSiteContentMap(
        ["hero.title1", "hero.title2", "hero.subtitle", "hero.cta", "hero.image"],
        locale,
      ),
      getSiteContent("story.image", locale),
      getSiteContentMap(["store.address", "store.phone", "store.whatsapp"], locale),
    ]);

  const hero = {
    title1: heroContent["hero.title1"],
    title2: heroContent["hero.title2"],
    subtitle: heroContent["hero.subtitle"],
    cta: heroContent["hero.cta"],
    image: heroContent["hero.image"],
  };

  return (
    <>
      <HeroSection content={hero} />
      <CategoriesSection categories={categories} />
      <StorySection image={storyImage} />
      <BenefitsSection />
      <FeaturedSection products={featured} />
      <LookbookSection />
      <StoreSection
        store={{
          address: storeCms["store.address"],
          phone: storeCms["store.phone"],
          whatsapp: storeCms["store.whatsapp"],
          mapQuery: storeCms["store.address"],
        }}
      />
      <JournalSection articles={articles} />
      <NewsletterSection />
    </>
  );
}
