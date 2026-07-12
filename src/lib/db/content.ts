import type { Locale } from "@/i18n/config";
import type { LookbookItem } from "@/lib/data";
import { lookbook as defaultLookbook } from "@/lib/data";
import { prisma } from "@/lib/prisma";

const defaults: Record<string, { he: string; en: string; group: string; labelHe: string; labelEn: string }> = {
  announcement: {
    labelHe: "הודעת עליון",
    labelEn: "Announcement Bar",
    group: "homepage",
    he: "איסוף חינם מהחנות · עבודת יד בסטודיו שלנו",
    en: "Free store pickup · Handcrafted in our atelier",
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
  "hero.eyebrow": {
    labelHe: "Hero — כותרת עליונה",
    labelEn: "Hero — Eyebrow",
    group: "homepage",
    he: "הקולקציה החדשה",
    en: "The New Collection",
  },
  "hero.scroll": {
    labelHe: "Hero — טקסט גלילה",
    labelEn: "Hero — Scroll Label",
    group: "homepage",
    he: "גלילה",
    en: "Scroll",
  },
  "story.eyebrow": {
    labelHe: "סיפור — כותרת עליונה",
    labelEn: "Story — Eyebrow",
    group: "homepage",
    he: "הסיפור שלנו",
    en: "Our Story",
  },
  "story.title": {
    labelHe: "סיפור — כותרת",
    labelEn: "Story — Title",
    group: "homepage",
    he: "הסיפור של שיראז",
    en: "The Story of Shiraz",
  },
  "story.body": {
    labelHe: "סיפור — תוכן",
    labelEn: "Story — Body",
    group: "homepage",
    he: "מתוך אהבה לפרטים הקטנים, SHIRAZ נולד בסטודיו קטן עם אמונה אחת — שתכשיט צריך להרגיש אישי. כל פריט מעוצב ומושלם בעבודת יד, נועד להילבש כל יום ולהישמר לכל החיים.",
    en: "Born from a love of detail, SHIRAZ began in a small atelier with a single belief — that jewelry should feel personal. Each piece is designed and finished by hand, made to be worn every day and remembered for a lifetime.",
  },
  "story.cta": {
    labelHe: "סיפור — כפתור",
    labelEn: "Story — CTA",
    group: "homepage",
    he: "קראו עוד",
    en: "Read More",
  },
  "story.image": {
    labelHe: "תמונת Our Story",
    labelEn: "Our Story Image",
    group: "homepage",
    he: "photo-1515562141207-7a88fb7ce338",
    en: "photo-1515562141207-7a88fb7ce338",
  },
  "categories.title": {
    labelHe: "קטגוריות — כותרת עליונה",
    labelEn: "Categories — Eyebrow",
    group: "homepage",
    he: "קנו לפי קטגוריה",
    en: "Shop by Category",
  },
  "categories.subtitle": {
    labelHe: "קטגוריות — כותרת",
    labelEn: "Categories — Title",
    group: "homepage",
    he: "כל תכשיט, אמירה שקטה.",
    en: "Every piece, a quiet statement.",
  },
  "benefits.gold": {
    labelHe: "יתרון — זהב",
    labelEn: "Benefit — Gold",
    group: "homepage",
    he: "זהב 14K",
    en: "14K Solid Gold",
  },
  "benefits.silver": {
    labelHe: "יתרון — כסף",
    labelEn: "Benefit — Silver",
    group: "homepage",
    he: "כסף 925",
    en: "925 Silver",
  },
  "benefits.handmade": {
    labelHe: "יתרון — עבודת יד",
    labelEn: "Benefit — Handmade",
    group: "homepage",
    he: "עבודת יד",
    en: "Handmade",
  },
  "benefits.warranty": {
    labelHe: "יתרון — אחריות",
    labelEn: "Benefit — Warranty",
    group: "homepage",
    he: "אחריות לכל החיים",
    en: "Lifetime Warranty",
  },
  "benefits.waterResistant": {
    labelHe: "יתרון — עמידות במים",
    labelEn: "Benefit — Water Resistant",
    group: "homepage",
    he: "עמיד במים",
    en: "Water Resistant",
  },
  "featured.eyebrow": {
    labelHe: "נבחרים — כותרת עליונה",
    labelEn: "Featured — Eyebrow",
    group: "homepage",
    he: "נבחרים",
    en: "Featured",
  },
  "featured.title": {
    labelHe: "נבחרים — כותרת",
    labelEn: "Featured — Title",
    group: "homepage",
    he: "הקולקציה",
    en: "The Collection",
  },
  "featured.subtitle": {
    labelHe: "נבחרים — תת-כותרת",
    labelEn: "Featured — Subtitle",
    group: "homepage",
    he: "פריטים נבחרים, מוכנים להיות שלך.",
    en: "Selected pieces, ready to be yours.",
  },
  "featured.cta": {
    labelHe: "נבחרים — כפתור",
    labelEn: "Featured — CTA",
    group: "homepage",
    he: "לכל המוצרים",
    en: "View All",
  },
  "lookbook.eyebrow": {
    labelHe: "לוקבוק — כותרת עליונה",
    labelEn: "Lookbook — Eyebrow",
    group: "homepage",
    he: "לוקבוק",
    en: "Lookbook",
  },
  "lookbook.title": {
    labelHe: "לוקבוק — כותרת",
    labelEn: "Lookbook — Title",
    group: "homepage",
    he: "כפי שנראה עליכן",
    en: "As Seen On You",
  },
  "lookbook.subtitle": {
    labelHe: "לוקבוק — תת-כותרת",
    labelEn: "Lookbook — Subtitle",
    group: "homepage",
    he: "בסטיילינג של הקהילה שלנו.",
    en: "Styled by our community.",
  },
  "journal.eyebrow": {
    labelHe: "מגזין — כותרת עליונה",
    labelEn: "Journal — Eyebrow",
    group: "homepage",
    he: "מגזין",
    en: "Journal",
  },
  "journal.title": {
    labelHe: "מגזין — כותרת",
    labelEn: "Journal — Title",
    group: "homepage",
    he: "סיפורים ומדריכים",
    en: "Stories & Guides",
  },
  "journal.subtitle": {
    labelHe: "מגזין — תת-כותרת",
    labelEn: "Journal — Subtitle",
    group: "homepage",
    he: "טיפוח, סטיילינג והשראה.",
    en: "Care, styling and inspiration.",
  },
  "journal.cta": {
    labelHe: "מגזין — כפתור",
    labelEn: "Journal — CTA",
    group: "homepage",
    he: "לכל המאמרים",
    en: "View All Articles",
  },
  "journal.readArticle": {
    labelHe: "מגזין — קישור למאמר",
    labelEn: "Journal — Read Article",
    group: "homepage",
    he: "קראו את המאמר",
    en: "Read Article",
  },
  "newsletter.eyebrow": {
    labelHe: "ניוזלטר — כותרת עליונה",
    labelEn: "Newsletter — Eyebrow",
    group: "homepage",
    he: "הישארו מעודכנות",
    en: "Stay in the Loop",
  },
  "newsletter.title": {
    labelHe: "ניוזלטר — כותרת",
    labelEn: "Newsletter — Title",
    group: "homepage",
    he: "הצטרפו לעולם של SHIRAZ",
    en: "Join the SHIRAZ world",
  },
  "newsletter.subtitle": {
    labelHe: "ניוזלטר — תת-כותרת",
    labelEn: "Newsletter — Subtitle",
    group: "homepage",
    he: "היו הראשונות לדעת על דגמים חדשים, אירועים פרטיים ומבצעים בלעדיים.",
    en: "Be the first to know about new arrivals, private events and exclusive offers.",
  },
  "newsletter.placeholder": {
    labelHe: "ניוזלטר — placeholder",
    labelEn: "Newsletter — Placeholder",
    group: "homepage",
    he: "כתובת האימייל שלך",
    en: "Your email address",
  },
  "newsletter.cta": {
    labelHe: "ניוזלטר — כפתור",
    labelEn: "Newsletter — CTA",
    group: "homepage",
    he: "הרשמה",
    en: "Subscribe",
  },
  "newsletter.success": {
    labelHe: "ניוזלטר — הודעת הצלחה",
    labelEn: "Newsletter — Success",
    group: "homepage",
    he: "תודה — ברוכה הבאה ל-SHIRAZ.",
    en: "Thank you — welcome to SHIRAZ.",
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
  "about.eyebrow": {
    labelHe: "אודות — כותרת עליונה",
    labelEn: "About — Eyebrow",
    group: "about",
    he: "הסיפור שלנו",
    en: "Our Story",
  },
  "about.title": {
    labelHe: "אודות — כותרת",
    labelEn: "About — Title",
    group: "about",
    he: "הסיפור של שיראז",
    en: "The Story of Shiraz",
  },
  "about.subtitle": {
    labelHe: "אודות — תת-כותרת",
    labelEn: "About — Subtitle",
    group: "about",
    he: "מתוך אהבה לפרטים הקטנים, SHIRAZ נולד בסטודיו קטן עם אמונה אחת — שתכשיט צריך להרגיש אישי.",
    en: "Born from a love of detail, SHIRAZ began in a small atelier with a single belief — that jewelry should feel personal.",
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
  "store.email": {
    labelHe: "אימייל ליצירת קשר",
    labelEn: "Contact Email",
    group: "store",
    he: "hello@shiraz.co.il",
    en: "hello@shiraz.co.il",
  },
  "store.eyebrow": {
    labelHe: "חנות — כותרת עליונה",
    labelEn: "Store — Eyebrow",
    group: "store",
    he: "בקרו אותנו",
    en: "Visit Us",
  },
  "store.title": {
    labelHe: "חנות — כותרת",
    labelEn: "Store — Title",
    group: "store",
    he: "בקרו בחנות",
    en: "Visit the Store",
  },
  "store.phoneLabel": {
    labelHe: "תווית טלפון",
    labelEn: "Phone Label",
    group: "store",
    he: "טלפון",
    en: "Phone",
  },
  "store.hoursLabel": {
    labelHe: "תווית שעות פעילות",
    labelEn: "Hours Label",
    group: "store",
    he: "שעות פעילות",
    en: "Opening Hours",
  },
  "store.hours.week": {
    labelHe: "שעות פעילות — א׳–ה׳",
    labelEn: "Hours — Sun–Thu",
    group: "store",
    he: "א׳–ה׳ · 10:00 – 20:00",
    en: "Sun–Thu · 10:00 – 20:00",
  },
  "store.hours.fri": {
    labelHe: "שעות פעילות — ו׳",
    labelEn: "Hours — Fri",
    group: "store",
    he: "ו׳ · 10:00 – 14:00",
    en: "Fri · 10:00 – 14:00",
  },
  "store.directions": {
    labelHe: "כפתור ניווט",
    labelEn: "Directions Button",
    group: "store",
    he: "ניווט",
    en: "Get Directions",
  },
  "store.whatsappLabel": {
    labelHe: "כפתור WhatsApp",
    labelEn: "WhatsApp Button",
    group: "store",
    he: "וואטסאפ",
    en: "WhatsApp",
  },
  "store.mapQuery": {
    labelHe: "חיפוש במפה (Google Maps)",
    labelEn: "Map Search Query",
    group: "store",
    he: "שדרות רוטשילד 12, תל אביב",
    en: "12 Rothschild Blvd, Tel Aviv",
  },
  "contact.eyebrow": {
    labelHe: "צור קשר — כותרת עליונה",
    labelEn: "Contact — Eyebrow",
    group: "contact",
    he: "צור קשר",
    en: "Contact",
  },
  "contact.title": {
    labelHe: "צור קשר — כותרת",
    labelEn: "Contact — Title",
    group: "contact",
    he: "נשמח לשמוע מכם",
    en: "We'd love to hear from you",
  },
  "contact.subtitle": {
    labelHe: "צור קשר — תת-כותרת",
    labelEn: "Contact — Subtitle",
    group: "contact",
    he: "מלאו את הטופס או צרו קשר ישירות — נחזור אליכם בהקדם.",
    en: "Fill out the form or reach us directly — we'll get back to you soon.",
  },
  "contact.label.name": {
    labelHe: "תווית שם",
    labelEn: "Name Label",
    group: "contact",
    he: "שם",
    en: "Name",
  },
  "contact.label.phone": {
    labelHe: "תווית טלפון",
    labelEn: "Phone Label",
    group: "contact",
    he: "טלפון",
    en: "Phone",
  },
  "contact.label.message": {
    labelHe: "תווית הודעה",
    labelEn: "Message Label",
    group: "contact",
    he: "הודעה",
    en: "Message",
  },
  "contact.submit": {
    labelHe: "כפתור שליחה",
    labelEn: "Submit Button",
    group: "contact",
    he: "שליחה",
    en: "Send",
  },
  "contact.submitting": {
    labelHe: "טקסט בזמן שליחה",
    labelEn: "Submitting Text",
    group: "contact",
    he: "שולח...",
    en: "Sending...",
  },
  "contact.success": {
    labelHe: "הודעת הצלחה",
    labelEn: "Success Message",
    group: "contact",
    he: "תודה! ההודעה נשלחה.",
    en: "Thank you! Message sent.",
  },
  "meta.title": {
    labelHe: "כותרת SEO",
    labelEn: "SEO Title",
    group: "meta",
    he: "SHIRAZ — תכשיטי יוקרה",
    en: "SHIRAZ — Fine Jewelry",
  },
  "meta.description": {
    labelHe: "תיאור SEO",
    labelEn: "SEO Description",
    group: "meta",
    he: "SHIRAZ — בית תכשיטים יוקרתי. תכשיטים בעבודת יד מזהב 14K וכסף 925. אני רואה אותך. תעז/י להיות את עצמך.",
    en: "SHIRAZ — a luxury jewelry house. Handcrafted pieces in 14K gold and 925 silver. I see you. Dare to be you.",
  },
  "lookbook.items": {
    labelHe: "Lookbook — JSON (id, image, span)",
    labelEn: "Lookbook — JSON (id, image, span)",
    group: "homepage",
    he: '[{"id":"lb1","image":"photo-1531995811006-35cb42e1a022","span":"tall"},{"id":"lb2","image":"photo-1524504388940-b1c1722653e1","span":"square"},{"id":"lb3","image":"photo-1490481651871-ab68de25d43d","span":"square"},{"id":"lb4","image":"photo-1506630448388-4e683c67ddb0","span":"wide"},{"id":"lb5","image":"photo-1596944924616-7b38e7cfac36","span":"square"},{"id":"lb6","image":"photo-1512201078372-9c6b2a0d528a","span":"tall"}]',
    en: '[{"id":"lb1","image":"photo-1531995811006-35cb42e1a022","span":"tall"},{"id":"lb2","image":"photo-1524504388940-b1c1722653e1","span":"square"},{"id":"lb3","image":"photo-1490481651871-ab68de25d43d","span":"square"},{"id":"lb4","image":"photo-1506630448388-4e683c67ddb0","span":"wide"},{"id":"lb5","image":"photo-1596944924616-7b38e7cfac36","span":"square"},{"id":"lb6","image":"photo-1512201078372-9c6b2a0d528a","span":"tall"}]',
  },
  "piercing.title": {
    labelHe: "פירסינג — כותרת",
    labelEn: "Piercing — Title",
    group: "piercing",
    he: "כל חור — פרק בסיפור שלך",
    en: "Every piercing — a chapter in your story",
  },
  "piercing.body": {
    labelHe: "פירסינג — תיאור",
    labelEn: "Piercing — Body",
    group: "piercing",
    he: "ב-SHIRAZ, אנחנו מציעים חוויית פירסינג מקצועית ומפנקת. הצוות שלנו מלווה אתכן בכל שלב — מייעוץ אישי, בחירת תכשיטים ועד טיפול מושלם.",
    en: "At SHIRAZ, we offer a professional and luxurious piercing experience. Our team guides you through every step — from personal consultation and jewelry selection to perfect aftercare.",
  },
  "piercing.image": {
    labelHe: "פירסינג — תמונת באנר",
    labelEn: "Piercing — Banner Image",
    group: "piercing",
    he: "photo-1531995811006-35cb42e1a022",
    en: "photo-1531995811006-35cb42e1a022",
  },
  "piercing.cta": {
    labelHe: "פירסינג — כפתור",
    labelEn: "Piercing — CTA",
    group: "piercing",
    he: "קביעת תור",
    en: "Book Appointment",
  },
  "info.shipping.title": {
    labelHe: "משלוחים — כותרת",
    labelEn: "Shipping — Title",
    group: "info",
    he: "איסוף מהחנות",
    en: "Store Pickup",
  },
  "info.shipping.body": {
    labelHe: "משלוחים — תוכן",
    labelEn: "Shipping — Body",
    group: "info",
    he: "כל ההזמנות באתר מוכנות לאיסוף מהחנות שלנו בתל אביב. לאחר אישור התשלום תקבלי מייל עם מספר הזמנה ופרטי האיסוף. ההזמנה תהיה מוכנה תוך 1–3 ימי עסקים.",
    en: "All online orders are available for pickup at our Tel Aviv store. After payment you will receive an email with your order number and pickup details. Orders are ready within 1–3 business days.",
  },
  "info.warranty.title": {
    labelHe: "אחריות — כותרת",
    labelEn: "Warranty — Title",
    group: "info",
    he: "אחריות ושירות",
    en: "Warranty & Service",
  },
  "info.warranty.body": {
    labelHe: "אחריות — תוכן",
    labelEn: "Warranty — Body",
    group: "info",
    he: "כל תכשיט SHIRAZ מגיע עם אחריות לשנה על פגמי ייצור. ניתן להגיע לחנות לבדיקה, התאמה או ניקוי — ללא עלות.",
    en: "Every SHIRAZ piece includes a one-year warranty against manufacturing defects. Visit our store for inspection, adjustment, or cleaning — complimentary.",
  },
  "info.care.title": {
    labelHe: "טיפול — כותרת",
    labelEn: "Care — Title",
    group: "info",
    he: "טיפול בתכשיטים",
    en: "Jewelry Care",
  },
  "info.care.body": {
    labelHe: "טיפול — תוכן",
    labelEn: "Care — Body",
    group: "info",
    he: "הימנעי ממגע עם בושם, קרמים ומים ככל האפשר. אחסני תכשיטים בנפרד, במקום יבוש. לניקוי — מטלית רכה ומים פושרים.",
    en: "Avoid contact with perfume, creams, and water when possible. Store pieces separately in a dry place. For cleaning — use a soft cloth and lukewarm water.",
  },
  "info.faq.title": {
    labelHe: "שאלות נפוצות — כותרת",
    labelEn: "FAQ — Title",
    group: "info",
    he: "שאלות נפוצות",
    en: "FAQ",
  },
  "info.faq.body": {
    labelHe: "שאלות נפוצות — תוכן",
    labelEn: "FAQ — Body",
    group: "info",
    he: "איך מזמינים? בוחרות מוצרים, מוסיפות לסל ומשלמות בכרטיס אשראי.\nאיך אוספים? מגיעות לחנות עם מספר ההזמנה מהמייל.\nאפשר להחליף? כן, תוך 14 יום — בתנאי שהפריט לא נלבש.",
    en: "How to order? Choose products, add to cart, and pay by credit card.\nHow to pickup? Visit the store with your order number from the email.\nCan I exchange? Yes, within 14 days — if unworn.",
  },
  "legal.privacy.title": {
    labelHe: "מדיניות פרטיות — כותרת",
    labelEn: "Privacy Policy — Title",
    group: "legal",
    he: "מדיניות פרטיות",
    en: "Privacy Policy",
  },
  "legal.privacy.body": {
    labelHe: "מדיניות פרטיות — תוכן",
    labelEn: "Privacy Policy — Body",
    group: "legal",
    he: "SHIRAZ מכבדת את פרטיותך.\n\nאנו אוספים שם, אימייל וטלפון לצורך עיבוד הזמנות ויצירת קשר. נתונים אלו לא נמכרים לצד שלישי.\n\nהרשמה ל-Newsletter מהווה הסכמה לקבלת עדכונים — ניתן לבקש הסרה בכל עת.\n\nלשאלות: hello@shiraz.co.il",
    en: "SHIRAZ respects your privacy.\n\nWe collect name, email, and phone to process orders and respond to inquiries. We do not sell your data to third parties.\n\nNewsletter signup constitutes consent to receive updates — you may unsubscribe at any time.\n\nQuestions: hello@shiraz.co.il",
  },
  "legal.terms.title": {
    labelHe: "תנאי שימוש — כותרת",
    labelEn: "Terms of Service — Title",
    group: "legal",
    he: "תנאי שימוש",
    en: "Terms of Service",
  },
  "legal.terms.body": {
    labelHe: "תנאי שימוש — תוכן",
    labelEn: "Terms of Service — Body",
    group: "legal",
    he: "רכישה באתר SHIRAZ מהווה הסכמה לתנאים אלו.\n\nכל המחירים בשקלים וכוללים מע״מ. התשלום מתבצע בכרטיס אשראי בלבד.\n\nההזמנה מוכנה לאיסוף מהחנות בתוך 1–3 ימי עסקים לאחר אישור התשלום.\n\nהחזרות והחלפות — תוך 14 יום, בתנאי שהפריט לא נלבש ונמצא באריזתו המקורית.",
    en: "Purchasing on SHIRAZ constitutes agreement to these terms.\n\nAll prices are in ILS and include VAT. Payment is by credit card only.\n\nOrders are ready for store pickup within 1–3 business days after payment confirmation.\n\nReturns and exchanges — within 14 days, if unworn and in original packaging.",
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
    const byKey = new Map(rows.map((r) => [r.key, r]));
    return Object.entries(defaults).map(([key, val]) => {
      const row = byKey.get(key);
      if (row) return row;
      return {
        id: key,
        key,
        labelHe: val.labelHe,
        labelEn: val.labelEn,
        valueHe: val.he,
        valueEn: val.en,
        group: val.group,
        updatedAt: new Date(),
      };
    });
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

export async function getLookbookItems(): Promise<LookbookItem[]> {
  try {
    const row = await prisma.siteContent.findUnique({ where: { key: "lookbook.items" } });
    const raw = row?.valueHe ?? defaults["lookbook.items"]?.he;
    if (raw) {
      const parsed = JSON.parse(raw) as LookbookItem[];
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    /* fallback */
  }
  return defaultLookbook;
}

export type ContentFieldType = "text" | "textarea" | "image" | "url" | "email" | "json";

export const CMS_GROUP_ORDER = [
  "store",
  "homepage",
  "about",
  "contact",
  "footer",
  "piercing",
  "info",
  "legal",
  "meta",
] as const;

export const CMS_GROUP_LABELS: Record<string, string> = {
  store: "פרטי החנות — כתובת, טלפון, מייל, שעות",
  homepage: "דף הבית — Hero, סיפור, קטגוריות ועוד",
  about: "דף אודות",
  contact: "דף צור קשר",
  footer: "פוטר ורשתות חברתיות",
  piercing: "דף פירסינג",
  info: "מידע ושירות",
  legal: "דפים משפטיים",
  meta: "SEO — כותרת ותיאור",
};

export function getContentFieldType(key: string): ContentFieldType {
  if (key === "lookbook.items") return "json";
  if (key.endsWith(".items") || key.includes(".body") || key === "about.subtitle") return "textarea";
  if (key.includes(".image")) return "image";
  if (key.includes("instagram") || key.includes("facebook") || key === "store.whatsapp") return "url";
  if (key.includes("email")) return "email";
  return "text";
}

export function getContentFieldHint(key: string, fieldType: ContentFieldType): string | undefined {
  if (fieldType === "image") return "Cloudinary URL, Unsplash ID, או העלאה";
  if (fieldType === "url") return "קישור מלא, למשל https://wa.me/972501234567";
  if (fieldType === "email") return "כתובת אימייל ליצירת קשר";
  if (fieldType === "json") return "JSON — id, image, span (tall/square/wide)";
  if (key === "store.mapQuery") return "טקסט לחיפוש ב-Google Maps (יכול להיות שונה מהכתובת)";
  return undefined;
}

export async function getSiteContentAll(locale: Locale): Promise<Record<string, string>> {
  return getSiteContentMap(Object.keys(defaults), locale);
}

export { defaults as siteContentDefaults };
