import type { Metadata } from "next";
import type { Locale } from "@/i18n/config";

const siteUrl = process.env.AUTH_URL ?? process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export function getSiteUrl(): string {
  return siteUrl.replace(/\/$/, "");
}

export function buildPageMetadata({
  locale,
  title,
  description,
  path = "",
}: {
  locale: Locale;
  title: string;
  description: string;
  path?: string;
}): Metadata {
  const url = `${getSiteUrl()}/${locale}${path}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        he: `${getSiteUrl()}/he${path}`,
        en: `${getSiteUrl()}/en${path}`,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "SHIRAZ",
      locale: locale === "he" ? "he_IL" : "en_US",
      type: "website",
    },
  };
}
