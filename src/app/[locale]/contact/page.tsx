import { isLocale, type Locale } from "@/i18n/config";
import { getSiteContentMap } from "@/lib/db/content";
import { ContactForm } from "@/components/contact/ContactForm";

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = (isLocale(raw) ? raw : "he") as Locale;

  const cms = await getSiteContentMap(
    ["store.address", "store.phone", "store.whatsapp", "footer.instagram"],
    locale,
  );

  return (
    <ContactForm
      info={{
        address: cms["store.address"],
        phone: cms["store.phone"],
        email: "hello@shiraz.co.il",
        whatsapp: cms["store.whatsapp"],
        instagram: cms["footer.instagram"],
        mapQuery: cms["store.address"],
      }}
    />
  );
}
