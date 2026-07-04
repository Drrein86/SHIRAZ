"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, X } from "lucide-react";
import { useI18n, localePath } from "@/i18n/provider";
import { useStore } from "@/lib/store";
import type { Product } from "@/lib/data";
import { formatPrice, mediaUrl } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function WishlistContent({ products }: { products: Product[] }) {
  const { locale, t } = useI18n();
  const { wishlist, toggleWishlist, addToCart } = useStore();
  const lp = (path: string) => localePath(locale, path);

  const items = wishlist
    .map((slug) => products.find((p) => p.slug === slug))
    .filter(Boolean) as Product[];

  if (items.length === 0) {
    return (
      <Container className="py-20 text-center">
        <Heart className="mx-auto h-8 w-8 text-gold" strokeWidth={1} />
        <h1 className="mt-4 font-serif text-3xl font-light text-ink">
          {t.common.wishlist}
        </h1>
        <p className="mt-4 text-mocha">
          {locale === "he" ? "אין מוצרים במועדפים" : "No items in wishlist"}
        </p>
        <div className="mt-8">
          <Button href={lp("/shop")} variant="solid">
            {t.common.explore}
          </Button>
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-10 md:py-16">
      <h1 className="mb-10 font-serif text-3xl font-light text-ink md:text-4xl">
        {t.common.wishlist}
      </h1>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((product) => (
          <article
            key={product.slug}
            className="flex gap-4 border border-stone/15 bg-cream p-4"
          >
            <Link
              href={lp(`/product/${product.slug}`)}
              className="relative h-28 w-24 shrink-0 overflow-hidden bg-ivory"
            >
              <Image
                src={mediaUrl(product.image, { w: 200, h: 250 })}
                alt={product.name[locale]}
                fill
                sizes="96px"
                className="object-cover"
              />
            </Link>
            <div className="flex flex-1 flex-col justify-between">
              <div>
                <Link
                  href={lp(`/product/${product.slug}`)}
                  className="font-serif text-lg text-ink hover:text-gold"
                >
                  {product.name[locale]}
                </Link>
                <p className="mt-1 text-sm text-mocha">
                  {formatPrice(product.price, locale)}
                </p>
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => addToCart(product.slug)}
                  className="text-[0.65rem] uppercase tracking-luxury text-ink hover:text-gold"
                >
                  {t.common.addToCart}
                </button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.slug)}
                  className="text-mocha hover:text-gold"
                  aria-label={locale === "he" ? "הסרה" : "Remove"}
                >
                  <X className="h-4 w-4" strokeWidth={1.25} />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Container>
  );
}
