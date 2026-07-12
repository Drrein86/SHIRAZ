"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { Check, CreditCard, MapPin } from "lucide-react";
import { useI18n, localePath } from "@/i18n/provider";
import { useStore } from "@/lib/store";
import type { Product } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import Link from "next/link";

const steps = ["details", "payment"] as const;

type CustomerDetails = {
  name: string;
  email: string;
  phone: string;
};

export function CheckoutSuccess({ orderNumber }: { orderNumber: string }) {
  const { locale } = useI18n();
  const { clearCart } = useStore();
  const lp = (path: string) => localePath(locale, path);

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <Container className="py-20 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-gold">
        <Check className="h-7 w-7 text-gold" strokeWidth={1.25} />
      </div>
      <h1 className="mt-6 font-serif text-3xl font-light text-ink">
        {locale === "he" ? "תודה!" : "Thank You!"}
      </h1>
      <p className="mt-4 text-mocha">
        {locale === "he"
          ? "התשלום התקבל. נשלח אליך אישור במייל עם פרטי האיסוף."
          : "Payment received. A confirmation email with pickup details is on its way."}
      </p>
      <p className="mt-2 text-sm text-gold">{orderNumber}</p>
      <div className="mt-8">
        <Button href={lp("/shop")} variant="solid">
          {locale === "he" ? "המשיכי לקנות" : "Continue Shopping"}
        </Button>
      </div>
    </Container>
  );
}

export function CheckoutContent({
  products,
  stripeEnabled,
  pickupAddress,
  cancelled,
}: {
  products: Product[];
  stripeEnabled: boolean;
  pickupAddress: string;
  cancelled?: boolean;
}) {
  const { locale } = useI18n();
  const { data: session } = useSession();
  const { cart } = useStore();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [paymentError, setPaymentError] = useState("");
  const [customer, setCustomer] = useState<CustomerDetails>({
    name: "",
    email: "",
    phone: "",
  });
  const lp = (path: string) => localePath(locale, path);

  useEffect(() => {
    if (session?.user) {
      setCustomer((c) => ({
        name: session.user?.name ?? c.name,
        email: session.user?.email ?? c.email,
        phone: c.phone,
      }));
    }
  }, [session]);

  const items = cart
    .map((item) => {
      const product = products.find((p) => p.slug === item.slug);
      return product ? { ...item, product } : null;
    })
    .filter(Boolean) as Array<{
    slug: string;
    quantity: number;
    product: Product;
  }>;

  const total = items.reduce(
    (sum, i) => sum + i.product.price * i.quantity,
    0,
  );
  const stockIssue = items.some(
    (i) => i.product.stock <= 0 || i.quantity > i.product.stock,
  );

  const labels = {
    details: locale === "he" ? "פרטים" : "Details",
    payment: locale === "he" ? "תשלום" : "Payment",
  };

  async function payWithStripe() {
    if (!stripeEnabled) return;
    setLoading(true);
    setPaymentError("");
    try {
      const res = await fetch("/api/checkout/stripe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: customer.name,
          customerEmail: customer.email,
          customerPhone: customer.phone,
          shippingMethod: "pickup",
          locale,
          items: items.map((i) => ({
            slug: i.slug,
            quantity: i.quantity,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) {
        const message =
          data.error === "Insufficient stock"
            ? locale === "he"
              ? "אחד הפריטים אזל מהמלאי"
              : "One of the items is out of stock"
            : locale === "he"
              ? "שגיאה בתשלום"
              : "Payment error";
        throw new Error(message);
      }
      window.location.href = data.url;
    } catch (err) {
      setPaymentError(
        err instanceof Error ? err.message : locale === "he" ? "שגיאה בתשלום" : "Payment error",
      );
      setLoading(false);
    }
  }

  if (items.length === 0) {
    return (
      <Container className="py-20 text-center">
        <h1 className="font-serif text-3xl font-light text-ink">Checkout</h1>
        <p className="mt-4 text-mocha">
          {locale === "he" ? "הסל שלך ריק" : "Your cart is empty"}
        </p>
        <div className="mt-8">
          <Button href={lp("/shop")} variant="solid">
            {locale === "he" ? "לחנות" : "Go to Shop"}
          </Button>
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-10 md:py-16">
      <h1 className="mb-10 font-serif text-3xl font-light text-ink">Checkout</h1>

      {cancelled && (
        <p className="mb-6 border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          {locale === "he" ? "התשלום בוטל. אפשר לנסות שוב." : "Payment was cancelled. You can try again."}
        </p>
      )}

      <div className="mb-8 flex items-start gap-3 border border-stone/20 bg-cream p-4">
        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.25} />
        <div>
          <p className="text-sm font-medium text-ink">
            {locale === "he" ? "איסוף מהחנות בלבד" : "Store pickup only"}
          </p>
          <p className="mt-1 text-xs text-mocha">{pickupAddress}</p>
        </div>
      </div>

      <ol className="mb-10 flex gap-8 border-b border-stone/15 pb-6">
        {steps.map((s, i) => (
          <li
            key={s}
            className={cn(
              "text-[0.6rem] uppercase tracking-luxury md:text-[0.65rem]",
              i <= step ? "text-gold" : "text-stone",
            )}
          >
            {labels[s]}
          </li>
        ))}
      </ol>

      <div className="grid gap-12 lg:grid-cols-[1fr_20rem]">
        <div>
          {step === 0 && (
            <>
              {!session?.user && (
                <p className="mb-4 text-sm text-mocha">
                  {locale === "he" ? (
                    <>
                      <Link href={lp("/login")} className="text-gold underline-offset-4 hover:underline">
                        התחברי עם Google
                      </Link>{" "}
                      למילוי אוטומטי של הפרטים
                    </>
                  ) : (
                    <>
                      <Link href={lp("/login")} className="text-gold underline-offset-4 hover:underline">
                        Sign in with Google
                      </Link>{" "}
                      to auto-fill your details
                    </>
                  )}
                </p>
              )}
              <form
                className="space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  const fd = new FormData(e.currentTarget);
                  setCustomer({
                    name: String(fd.get("name") ?? ""),
                    email: String(fd.get("email") ?? ""),
                    phone: String(fd.get("phone") ?? ""),
                  });
                  setStep(1);
                }}
              >
                <Field
                  label={locale === "he" ? "שם מלא" : "Full Name"}
                  name="name"
                  defaultValue={customer.name}
                  required
                />
                <Field
                  label="Email"
                  name="email"
                  type="email"
                  defaultValue={customer.email}
                  required
                />
                <Field
                  label={locale === "he" ? "טלפון" : "Phone"}
                  name="phone"
                  type="tel"
                  defaultValue={customer.phone}
                />
                <Button type="submit" variant="solid">
                  {locale === "he" ? "המשך לתשלום" : "Continue to Payment"}
                </Button>
              </form>
            </>
          )}
          {step === 1 && (
            <div>
              <div className="border border-stone/30 bg-cream p-5">
                <div className="flex items-center gap-3">
                  <CreditCard className="h-5 w-5 text-gold" strokeWidth={1.25} />
                  <div>
                    <p className="text-sm font-medium text-ink">
                      {locale === "he" ? "תשלום בכרטיס אשראי" : "Credit Card Payment"}
                    </p>
                    <p className="mt-1 text-xs text-mocha">Visa · Mastercard · American Express</p>
                  </div>
                </div>
              </div>

              <p className="mt-6 text-sm text-mocha">
                {locale === "he"
                  ? `סה״כ לתשלום: ${formatPrice(total, locale)}`
                  : `Total: ${formatPrice(total, locale)}`}
              </p>

              {!stripeEnabled ? (
                <p className="mt-4 border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
                  {locale === "he"
                    ? "מערכת התשלומים לא מוגדרת. הוסיפו STRIPE_SECRET_KEY ל-.env"
                    : "Payment system not configured. Add STRIPE_SECRET_KEY to .env"}
                </p>
              ) : stockIssue ? (
                <p className="mt-4 border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                  {locale === "he"
                    ? "אחד הפריטים בסל אזל מהמלאי או שכמות הזמינה גדולה מהמלאי"
                    : "An item in your cart is out of stock or quantity exceeds availability"}
                </p>
              ) : (
                <>
                <Button
                  variant="solid"
                  className="mt-6"
                  disabled={loading || stockIssue}
                  onClick={payWithStripe}
                >
                  {loading
                    ? locale === "he"
                      ? "מעבד..."
                      : "Processing..."
                    : locale === "he"
                      ? "מעבר לתשלום מאובטח"
                      : "Proceed to Secure Payment"}
                </Button>
                {paymentError && (
                  <p className="mt-4 border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                    {paymentError}
                  </p>
                )}
                </>
              )}

              <button
                type="button"
                onClick={() => setStep(0)}
                className="mt-4 text-xs text-mocha hover:text-ink"
              >
                {locale === "he" ? "← חזרה" : "← Back"}
              </button>
            </div>
          )}
        </div>

        <aside className="h-fit border border-stone/15 bg-cream p-6">
          <p className="text-[0.65rem] uppercase tracking-luxury text-mocha">
            {items.length} {locale === "he" ? "פריטים" : "items"}
          </p>
          <ul className="mt-4 space-y-3 border-b border-stone/15 pb-4">
            {items.map(({ slug, quantity, product }) => (
              <li key={slug} className="flex justify-between gap-2 text-sm">
                <span className="text-mocha">
                  {product.name[locale]} × {quantity}
                </span>
                <span className="text-ink">{formatPrice(product.price * quantity, locale)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xl font-light text-ink">
            {formatPrice(total, locale)}
          </p>
        </aside>
      </div>
    </Container>
  );
}

function Field({
  label,
  name,
  type = "text",
  defaultValue,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  defaultValue?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-[0.65rem] uppercase tracking-luxury text-mocha">{label}</span>
      <input
        name={name}
        type={type}
        defaultValue={defaultValue}
        required={required}
        className="mt-1.5 w-full border border-stone/30 bg-ivory px-4 py-3 text-sm outline-none focus:border-gold"
      />
    </label>
  );
}
