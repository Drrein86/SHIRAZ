"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart, Plus } from "lucide-react";
import { useI18n, localePath } from "@/i18n/provider";
import { useStore } from "@/lib/store";
import type { Product } from "@/lib/data";
import { formatPrice, unsplash, cn } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  const { locale, t } = useI18n();
  const { addToCart, toggleWishlist, isWished } = useStore();
  const lp = (path: string) => localePath(locale, path);

  return (
    <article className="group relative">
      <Link href={lp(`/product/${product.slug}`)} className="block">
        <div className="relative aspect-[3/4] overflow-hidden bg-cream">
          <Image
            src={unsplash(product.image, { w: 800, h: 1067 })}
            alt={product.name[locale]}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-[var(--ease-lux)] group-hover:scale-105"
          />
          <Image
            src={unsplash(product.hoverImage, { w: 800, h: 1067 })}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100"
          />

          {product.isNew && (
            <span className="absolute start-3 top-3 bg-ivory/90 px-2.5 py-1 text-[0.6rem] uppercase tracking-luxury text-ink">
              {t.common.new}
            </span>
          )}
          {product.compareAt && (
            <span className="absolute start-3 top-3 bg-gold px-2.5 py-1 text-[0.6rem] uppercase tracking-luxury text-ivory">
              {t.common.sale}
            </span>
          )}

          <div className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-center gap-3 bg-ivory/95 py-3 transition-transform duration-500 ease-[var(--ease-lux)] group-hover:translate-y-0">
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                addToCart(product.slug);
              }}
              className="flex items-center gap-1.5 text-[0.65rem] uppercase tracking-luxury text-ink transition-colors hover:text-gold"
            >
              <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
              {t.common.quickAdd}
            </button>
          </div>
        </div>
      </Link>

      <button
        type="button"
        onClick={() => toggleWishlist(product.slug)}
        className={cn(
          "absolute end-3 top-3 flex h-8 w-8 items-center justify-center bg-ivory/80 transition-colors hover:bg-ivory",
          isWished(product.slug) && "text-gold",
        )}
        aria-label={t.common.wishlist}
      >
        <Heart
          className="h-3.5 w-3.5"
          strokeWidth={1.25}
          fill={isWished(product.slug) ? "currentColor" : "none"}
        />
      </button>

      <div className="mt-4 text-center">
        <Link
          href={lp(`/product/${product.slug}`)}
          className="font-serif text-base text-ink transition-colors hover:text-gold md:text-lg"
        >
          {product.name[locale]}
        </Link>
        <p className="mt-1 text-sm text-mocha">
          {product.compareAt ? (
            <>
              <span className="text-stone line-through">
                {formatPrice(product.compareAt, locale)}
              </span>{" "}
              <span className="text-gold">
                {formatPrice(product.price, locale)}
              </span>
            </>
          ) : (
            formatPrice(product.price, locale)
          )}
        </p>
      </div>
    </article>
  );
}
