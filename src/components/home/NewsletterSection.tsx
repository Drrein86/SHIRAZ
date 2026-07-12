"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/provider";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";

export type NewsletterContent = {
  eyebrow: string;
  title: string;
  subtitle: string;
  placeholder: string;
  cta: string;
  success: string;
};

export function NewsletterSection({ content }: { content?: NewsletterContent }) {
  const { locale, t } = useI18n();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error("failed");
      setSubmitted(true);
    } catch {
      setError(locale === "he" ? "שגיאה בהרשמה. נסו שוב." : "Failed to subscribe. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="border-t border-stone/15 bg-cream py-16 md:py-20">
      <Container className="max-w-2xl text-center">
        <FadeIn>
          <p className="mb-3 text-[0.65rem] uppercase tracking-luxury text-gold">
            {content?.eyebrow ?? t.newsletter.eyebrow}
          </p>
          <h2 className="font-serif text-3xl font-light text-ink md:text-4xl">
            {content?.title ?? t.newsletter.title}
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-mocha">
            {content?.subtitle ?? t.newsletter.subtitle}
          </p>

          {submitted ? (
            <p className="mt-8 font-serif text-lg text-gold">
              {content?.success ?? t.newsletter.success}
            </p>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
                placeholder={content?.placeholder ?? t.newsletter.placeholder}
                className="flex-1 border border-stone/30 bg-ivory px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-gold disabled:opacity-50"
              />
              <Button type="submit" variant="solid" disabled={loading}>
                {loading ? "..." : (content?.cta ?? t.newsletter.cta)}
              </Button>
            </form>
          )}
          {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
        </FadeIn>
      </Container>
    </section>
  );
}
