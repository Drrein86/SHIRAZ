import type { Locale } from "@/i18n/config";
import { prisma } from "@/lib/prisma";

const defaults: Record<string, { he: string; en: string; group: string; labelHe: string; labelEn: string }> = {
  announcement: {
    labelHe: "הודעת עליון",
    labelEn: "Announcement Bar",
    group: "homepage",
    he: "משלוח חינם על כל ההזמנות · עבודת יד בסטודיו שלנו",
    en: "Complimentary shipping on all orders · Handcrafted in our atelier",
  },
  "hero.title1": {
    labelHe: "כותרת Hero 1",
    labelEn: "Hero Title 1",
    group: "homepage",
    he: "אני רואה אותך.",
    en: "I SEE YOU.",
  },
  "hero.title2": {
    labelHe: "כותרת Hero 2",
    labelEn: "Hero Title 2",
    group: "homepage",
    he: "תעזי להיות את עצמך.",
    en: "DARE TO BE YOU.",
  },
  "hero.subtitle": {
    labelHe: "תת-כותרת Hero",
    labelEn: "Hero Subtitle",
    group: "homepage",
    he: "תכשיטים לאלו שנושאות את הסיפור שלהן.",
    en: "Jewelry crafted for those who wear their story.",
  },
  "hero.cta": {
    labelHe: "כפתור Hero",
    labelEn: "Hero CTA",
    group: "homepage",
    he: "גלו את הקולקציה",
    en: "Explore the Collection",
  },
  "hero.image": {
    labelHe: "תמונת Hero (Cloudinary URL / Unsplash ID)",
    labelEn: "Hero Image (Cloudinary URL / Unsplash ID)",
    group: "homepage",
    he: "photo-1531995811006-35cb42e1a022",
    en: "photo-1531995811006-35cb42e1a022",
  },
  "story.image": {
    labelHe: "תמונת Our Story",
    labelEn: "Our Story Image",
    group: "homepage",
    he: "photo-1515562141207-7a88fb7ce338",
    en: "photo-1515562141207-7a88fb7ce338",
  },
  "footer.tagline": {
    labelHe: "סלוגן Footer",
    labelEn: "Footer Tagline",
    group: "footer",
    he: "תכשיטים יוקרתיים בעבודת יד — מסטודיו בתל אביב.",
    en: "Handcrafted luxury jewelry — from our Tel Aviv atelier.",
  },
  "footer.instagram": {
    labelHe: "קישור Instagram",
    labelEn: "Instagram URL",
    group: "footer",
    he: "https://instagram.com",
    en: "https://instagram.com",
  },
  "footer.facebook": {
    labelHe: "קישור Facebook",
    labelEn: "Facebook URL",
    group: "footer",
    he: "https://facebook.com",
    en: "https://facebook.com",
  },
  "about.paragraph1": {
    labelHe: "אודות — פסקה 1",
    labelEn: "About — Paragraph 1",
    group: "about",
    he: "SHIRAZ נולד מתוך אהבה לפרטים הקטנים. בסטודיו שלנו בתל אביב, כל תכשיט מעוצב ומושלם בעבודת יד — מזהב 14K וכסף 925, עם אבנים נבחרות וגימור מושלם.",
    en: "SHIRAZ was born from a love of detail. In our Tel Aviv atelier, every piece is designed and finished by hand — in 14K gold and 925 silver, with selected stones and impeccable finishing.",
  },
  "about.paragraph2": {
    labelHe: "אודות — פסקה 2",
    labelEn: "About — Paragraph 2",
    group: "about",
    he: "אנחנו מאמינים שתכשיט הוא הרבה יותר מקישוט — הוא אמירה, זיכרון, חלק מהסיפור שלך.",
    en: "We believe jewelry is more than adornment — it is a statement, a memory, part of your story.",
  },
  "about.value1.title": {
    labelHe: "ערך 1 — כותרת",
    labelEn: "Value 1 — Title",
    group: "about",
    he: "איכות",
    en: "Quality",
  },
  "about.value1.body": {
    labelHe: "ערך 1 — תיאור",
    labelEn: "Value 1 — Body",
    group: "about",
    he: "כל פריט עובר בדיקה קפדנית לפני שהוא יוצא מהסטודיו.",
    en: "Every piece undergoes rigorous inspection before leaving our atelier.",
  },
  "about.value2.title": {
    labelHe: "ערך 2 — כותרת",
    labelEn: "Value 2 — Title",
    group: "about",
    he: "אישיות",
    en: "Personal",
  },
  "about.value2.body": {
    labelHe: "ערך 2 — תיאור",
    labelEn: "Value 2 — Body",
    group: "about",
    he: "תכשיטים שנועדו לספר את הסיפור שלך.",
    en: "Jewelry designed to tell your story.",
  },
  "about.value3.title": {
    labelHe: "ערך 3 — כותרת",
    labelEn: "Value 3 — Title",
    group: "about",
    he: "קיימות",
    en: "Timeless",
  },
  "about.value3.body": {
    labelHe: "ערך 3 — תיאור",
    labelEn: "Value 3 — Body",
    group: "about",
    he: "עיצובים קלאסיים שלא יוצאים מהאופנה.",
    en: "Classic designs that never go out of style.",
  },
  "about.image": {
    labelHe: "תמונת באנר אודות",
    labelEn: "About Banner Image",
    group: "about",
    he: "photo-1515562141207-7a88fb7ce338",
    en: "photo-1515562141207-7a88fb7ce338",
  },
  "store.address": {
    labelHe: "כתובת החנות",
    labelEn: "Store Address",
    group: "store",
    he: "שדרות רוטשילד 12, תל אביב",
    en: "12 Rothschild Blvd, Tel Aviv",
  },
  "store.phone": {
    labelHe: "טלפון",
    labelEn: "Phone",
    group: "store",
    he: "03-123-4567",
    en: "03-123-4567",
  },
  "store.whatsapp": {
    labelHe: "קישור WhatsApp",
    labelEn: "WhatsApp Link",
    group: "store",
    he: "https://wa.me/972501234567",
    en: "https://wa.me/972501234567",
  },
};

export async function getSiteContent(key: string, locale: Locale): Promise<string> {
  try {
    const row = await prisma.siteContent.findUnique({ where: { key } });
    if (row) return locale === "he" ? row.valueHe : row.valueEn;
  } catch {
    /* fallback */
  }
  const def = defaults[key];
  return def ? def[locale] : "";
}

export async function getSiteContentMap(
  keys: string[],
  locale: Locale,
): Promise<Record<string, string>> {
  const entries = await Promise.all(
    keys.map(async (key) => [key, await getSiteContent(key, locale)] as const),
  );
  return Object.fromEntries(entries);
}

export async function getAllSiteContent() {
  try {
    const rows = await prisma.siteContent.findMany({ orderBy: { key: "asc" } });
    if (rows.length > 0) return rows;
  } catch {
    /* fallback */
  }
  return Object.entries(defaults).map(([key, val]) => ({
    id: key,
    key,
    labelHe: val.labelHe,
    labelEn: val.labelEn,
    valueHe: val.he,
    valueEn: val.en,
    group: val.group,
    updatedAt: new Date(),
  }));
}

export async function upsertSiteContent(
  key: string,
  data: { valueHe: string; valueEn: string; labelHe?: string; labelEn?: string; group?: string },
) {
  const def = defaults[key];
  return prisma.siteContent.upsert({
    where: { key },
    create: {
      key,
      valueHe: data.valueHe,
      valueEn: data.valueEn,
      labelHe: data.labelHe ?? def?.labelHe ?? key,
      labelEn: data.labelEn ?? def?.labelEn ?? key,
      group: data.group ?? def?.group ?? "general",
    },
    update: {
      valueHe: data.valueHe,
      valueEn: data.valueEn,
    },
  });
}

export { defaults as siteContentDefaults };
