"use client";

import { signIn } from "next-auth/react";
import Link from "next/link";
import { useI18n, localePath } from "@/i18n/provider";
import { Container } from "@/components/ui/Container";

export function CustomerLoginForm() {
  const { locale } = useI18n();
  const lp = (path: string) => localePath(locale, path);

  return (
    <Container className="max-w-md py-16">
      <h1 className="mb-4 text-center font-serif text-3xl font-light text-ink">
        {locale === "he" ? "התחברות" : "Sign In"}
      </h1>
      <p className="mb-10 text-center text-sm text-mocha">
        {locale === "he"
          ? "התחברי עם Google כדי לצפות בהזמנות ולעקוב אחרי הרכישות שלך."
          : "Sign in with Google to view orders and track your purchases."}
      </p>

      <button
        type="button"
        onClick={() => signIn("google", { callbackUrl: lp("/account") })}
        className="flex w-full items-center justify-center gap-3 border border-stone/30 bg-ivory py-4 text-xs uppercase tracking-luxury text-ink transition-colors hover:border-ink"
      >
        <GoogleIcon />
        {locale === "he" ? "המשיכי עם Google" : "Continue with Google"}
      </button>

      <p className="mt-10 text-center text-sm text-mocha">
        <Link href={lp("/shop")} className="text-gold underline-offset-4 hover:underline">
          {locale === "he" ? "← חזרה לחנות" : "← Back to shop"}
        </Link>
      </p>
    </Container>
  );
}

function GoogleIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden>
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}
