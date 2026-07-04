"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, X } from "lucide-react";
import { useI18n, localePath } from "@/i18n/provider";
import { useStore } from "@/lib/store";
import type { Product } from "@/lib/data";
import { formatPrice, unsplash } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function CartContent({ products }: { products: Product[] }) {
  const { locale, t } = useI18n();
  const { cart, updateCartQuantity, removeFromCart } = useStore();
  const lp = (path: string) => localePath(locale, path);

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

  const subtotal = items.reduce(
    (sum, i) => sum + i.product.price * i.quantity,
    0,
  );
  const shipping = items.length > 0 ? 0 : 0;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <Container className="py-20 text-center">
        <h1 className="font-serif text-3xl font-light text-ink">{t.common.cart}</h1>
        <p className="mt-4 text-mocha">
          {locale === "he" ? "הסל שלך ריק" : "Your cart is empty"}
        </p>
        <div className="mt-8">
          <Button href={lp("/shop")} variant="solid">
            {t.common.shopNow}
          </Button>
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-10 md:py-16">
      <h1 className="mb-10 font-serif text-3xl font-light text-ink md:text-4xl">
        {t.common.cart}
      </h1>

      <div className="grid gap-12 lg:grid-cols-[1fr_22rem]">
        <ul className="divide-y divide-stone/15">
          {items.map(({ slug, quantity, product }) => (
            <li key={slug} className="flex gap-4 py-6 md:gap-6">
              <Link
                href={lp(`/product/${slug}`)}
                className="relative h-24 w-20 shrink-0 overflow-hidden bg-cream md:h-28 md:w-24"
              >
                <Image
                  src={unsplash(product.image, { w: 200, h: 250 })}
                  alt={product.name[locale]}
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </Link>
              <div className="flex flex-1 flex-col justify-between">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <Link
                      href={lp(`/product/${slug}`)}
                      className="font-serif text-lg text-ink hover:text-gold"
                    >
                      {product.name[locale]}
                    </Link>
                    <p className="mt-1 text-xs text-mocha">
                      {product.material[locale]}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFromCart(slug)}
                    aria-label={t.common.close}
                  >
                    <X className="h-4 w-4 text-stone hover:text-ink" strokeWidth={1.25} />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center border border-stone/30">
                    <button
                      type="button"
                      onClick={() =>
                        updateCartQuantity(slug, quantity - 1)
                      }
                      className="px-2.5 py-1.5"
                    >
                      <Minus className="h-3 w-3" strokeWidth={1.25} />
                    </button>
                    <span className="w-6 text-center text-xs">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateCartQuantity(slug, quantity + 1)}
                      className="px-2.5 py-1.5"
                    >
                      <Plus className="h-3 w-3" strokeWidth={1.25} />
                    </button>
                  </div>
                  <span className="text-sm text-ink">
                    {formatPrice(product.price * quantity, locale)}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="h-fit border border-stone/15 bg-cream p-6">
          <h2 className="text-[0.65rem] uppercase tracking-luxury text-mocha">
            {locale === "he" ? "סיכום" : "Summary"}
          </h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-mocha">{locale === "he" ? 'סה"כ' : "Subtotal"}</dt>
              <dd>{formatPrice(subtotal, locale)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-mocha">{locale === "he" ? "משלוח" : "Shipping"}</dt>
              <dd>{locale === "he" ? "חינם" : "Free"}</dd>
            </div>
            <div className="flex justify-between border-t border-stone/15 pt-3 font-medium">
              <dt>{locale === "he" ? "סה״כ" : "Total"}</dt>
              <dd>{formatPrice(total, locale)}</dd>
            </div>
          </dl>
          <div className="mt-6">
            <Button href={lp("/checkout")} variant="solid" className="w-full">
              Checkout
            </Button>
          </div>
        </aside>
      </div>
    </Container>
  );
}
