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
    [
      "store.address",
      "store.phone",
      "store.whatsapp",
      "store.whatsappLabel",
      "footer.instagram",
      "store.email",
      "store.mapQuery",
      "contact.eyebrow",
      "contact.title",
      "contact.subtitle",
      "contact.label.name",
      "contact.label.phone",
      "contact.label.message",
      "contact.submit",
      "contact.submitting",
      "contact.success",
    ],
    locale,
  );

  return (
    <ContactForm
      info={{
        address: cms["store.address"],
        phone: cms["store.phone"],
        email: cms["store.email"],
        whatsapp: cms["store.whatsapp"],
        whatsappLabel: cms["store.whatsappLabel"],
        instagram: cms["footer.instagram"],
        mapQuery: cms["store.mapQuery"] || cms["store.address"],
      }}
      content={{
        eyebrow: cms["contact.eyebrow"],
        title: cms["contact.title"],
        subtitle: cms["contact.subtitle"],
        labelName: cms["contact.label.name"],
        labelPhone: cms["contact.label.phone"],
        labelMessage: cms["contact.label.message"],
        submit: cms["contact.submit"],
        submitting: cms["contact.submitting"],
        success: cms["contact.success"],
      }}
    />
  );
}
