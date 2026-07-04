"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, MessageCircle, Share2 } from "lucide-react";
import { useI18n } from "@/i18n/provider";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

export type ContactInfo = {
  address: string;
  phone: string;
  email: string;
  whatsapp: string;
  instagram: string;
  mapQuery: string;
};

export function ContactForm({ info }: { info: ContactInfo }) {
  const { locale, t } = useI18n();
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const fd = new FormData(e.currentTarget);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fd.get("name"),
          email: fd.get("email"),
          phone: fd.get("phone") || undefined,
          message: fd.get("message"),
        }),
      });

      if (!res.ok) throw new Error("failed");
      setSent(true);
    } catch {
      setError(locale === "he" ? "שגיאה בשליחה. נסו שוב." : "Failed to send. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Container className="py-12 md:py-16">
      <SectionHeading
        eyebrow={t.nav.contact}
        title={locale === "he" ? "נשמח לשמוע מכם" : "We'd love to hear from you"}
        subtitle={
          locale === "he"
            ? "מלאו את הטופס או צרו קשר ישירות — נחזור אליכם בהקדם."
            : "Fill out the form or reach us directly — we'll get back to you soon."
        }
      />

      <div className="grid gap-12 lg:grid-cols-2">
        {sent ? (
          <div className="flex items-center justify-center py-12">
            <p className="font-serif text-xl text-gold">
              {locale === "he" ? "תודה! ההודעה נשלחה." : "Thank you! Message sent."}
            </p>
          </div>
        ) : (
          <form className="space-y-4" onSubmit={handleSubmit}>
            {error && (
              <div className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            )}
            <Field label={locale === "he" ? "שם" : "Name"} name="name" disabled={loading} />
            <Field label={locale === "he" ? "טלפון" : "Phone"} name="phone" type="tel" disabled={loading} />
            <Field label="Email" name="email" type="email" disabled={loading} />
            <label className="block">
              <span className="text-[0.65rem] uppercase tracking-luxury text-mocha">
                {locale === "he" ? "הודעה" : "Message"}
              </span>
              <textarea
                name="message"
                required
                rows={5}
                disabled={loading}
                className="mt-1.5 w-full resize-none border border-stone/30 bg-ivory px-4 py-3 text-sm outline-none focus:border-gold disabled:opacity-50"
              />
            </label>
            <Button type="submit" variant="solid" disabled={loading}>
              {loading
                ? locale === "he"
                  ? "שולח..."
                  : "Sending..."
                : locale === "he"
                  ? "שליחה"
                  : "Send"}
            </Button>
          </form>
        )}

        <div className="space-y-6">
          <ContactRow icon={MapPin} text={info.address} />
          <ContactRow icon={Phone} text={info.phone} />
          <ContactRow icon={Mail} text={info.email} />

          <div className="flex gap-4 pt-4">
            <a
              href={info.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-mocha transition-colors hover:text-gold"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.25} />
              {t.store.whatsapp}
            </a>
            <a
              href={info.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-mocha transition-colors hover:text-gold"
            >
              <Share2 className="h-4 w-4" strokeWidth={1.25} />
              Instagram
            </a>
          </div>

          <div className="aspect-[4/3] overflow-hidden bg-sand">
            <iframe
              title="Map"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(info.mapQuery)}&output=embed`}
              className="h-full w-full border-0 grayscale-[30%]"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </Container>
  );
}

function Field({
  label,
  name,
  type = "text",
  disabled,
}: {
  label: string;
  name: string;
  type?: string;
  disabled?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-[0.65rem] uppercase tracking-luxury text-mocha">{label}</span>
      <input
        name={name}
        type={type}
        required={name !== "phone"}
        disabled={disabled}
        className="mt-1.5 w-full border border-stone/30 bg-ivory px-4 py-3 text-sm outline-none focus:border-gold disabled:opacity-50"
      />
    </label>
  );
}

function ContactRow({
  icon: Icon,
  text,
}: {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  text: string;
}) {
  return (
    <div className="flex items-start gap-3 text-sm text-mocha">
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.25} />
      <span>{text}</span>
    </div>
  );
}
