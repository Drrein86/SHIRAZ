import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, localeDirection, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { I18nProvider } from "@/i18n/provider";
import { StoreProvider } from "@/lib/store";
import { AuthProvider } from "@/components/auth/AuthProvider";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { getSiteContent, getSiteContentMap } from "@/lib/db/content";
import { buildPageMetadata } from "@/lib/seo";

export async function generateStaticParams() {
  return [{ locale: "he" }, { locale: "en" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : "he";
  const t = await getDictionary(locale);
  const meta = await getSiteContentMap(["meta.title", "meta.description"], locale as Locale);
  return buildPageMetadata({
    locale,
    title: meta["meta.title"] || t.meta.title,
    description: meta["meta.description"] || t.meta.description,
  });
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();

  const locale = raw as Locale;
  const dictionary = await getDictionary(locale);
  const announcement = await getSiteContent("announcement", locale);
  const footerCms = await getSiteContentMap(
    ["footer.tagline", "footer.instagram", "footer.facebook"],
    locale,
  );

  const social = {
    instagram: footerCms["footer.instagram"],
    facebook: footerCms["footer.facebook"],
  };

  return (
    <I18nProvider locale={locale} dictionary={dictionary}>
      <AuthProvider>
        <StoreProvider>
          <div lang={locale} dir={localeDirection[locale]}>
            <AnnouncementBar text={announcement} />
            <Header social={social} />
            <main>{children}</main>
            <Footer
              cms={{
                tagline: footerCms["footer.tagline"],
                instagram: footerCms["footer.instagram"],
                facebook: footerCms["footer.facebook"],
              }}
            />
          </div>
        </StoreProvider>
      </AuthProvider>
    </I18nProvider>
  );
}
