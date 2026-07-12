"use client";

import { useState } from "react";
import Image from "next/image";
import { Heart, Minus, Plus, Share2 } from "lucide-react";
import { useI18n, localePath } from "@/i18n/provider";
import { useStore } from "@/lib/store";
import type { Product } from "@/lib/data";
import { formatPrice, mediaUrl, cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ProductCard } from "@/components/product/ProductCard";

const accordionKeys = [
  { id: "description", he: "תיאור", en: "Description" },
  { id: "materials", he: "חומרים", en: "Materials" },
  { id: "shipping", he: "איסוף", en: "Pickup" },
  { id: "care", he: "טיפול", en: "Care" },
] as const;

export function ProductDetail({
  product,
  related,
  infoTexts,
}: {
  product: Product;
  related: Product[];
  infoTexts: { shipping: string; care: string };
}) {
  const { locale, t } = useI18n();
  const { addToCart, toggleWishlist, isWished } = useStore();
  const [activeImage, setActiveImage] = useState(product.image);
  const [qty, setQty] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<string | null>("description");
  const lp = (path: string) => localePath(locale, path);

  const inStock = product.stock > 0;
  const maxQty = Math.max(1, product.stock);
  const images = [product.image, product.hoverImage, product.image].filter(Boolean);

  const defaultDescription =
    locale === "he"
      ? "תכשיט בעבודת יד מזהב 14K או כסף 925. כל פריט עובר בדיקת איכות קפדנית לפני יציאה מהסטודיו."
      : "Handcrafted piece in 14K gold or 925 silver. Each item undergoes rigorous quality inspection before leaving our atelier.";

  const accordionContent: Record<string, string> = {
    description: product.description?.[locale]?.trim() || defaultDescription,
    materials: product.material[locale],
    shipping: infoTexts.shipping,
    care: infoTexts.care,
  };

  return (
    <Container className="py-10 md:py-16">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <div className="relative aspect-square overflow-hidden bg-cream">
            <Image
              src={mediaUrl(activeImage, { w: 1000, h: 1000 })}
              alt={product.name[locale]}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>
          <div className="mt-3 flex gap-2">
            {images.map((img, i) => (
              <button
                key={`${img}-${i}`}
                type="button"
                onClick={() => setActiveImage(img)}
                className={cn(
                  "relative h-16 w-16 overflow-hidden border bg-cream transition-colors md:h-20 md:w-20",
                  activeImage === img ? "border-gold" : "border-transparent",
                )}
              >
                <Image
                  src={mediaUrl(img, { w: 160, h: 160 })}
                  alt=""
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-[0.65rem] uppercase tracking-luxury text-gold">
            {product.material[locale]}
          </p>
          <h1 className="mt-2 font-serif text-3xl font-light text-ink md:text-4xl">
            {product.name[locale]}
          </h1>

          <div className="mt-4 text-xl text-ink">
            {product.compareAt ? (
              <>
                <span className="text-stone line-through">
                  {formatPrice(product.compareAt, locale)}
                </span>{" "}
                <span className="text-gold">{formatPrice(product.price, locale)}</span>
              </>
            ) : (
              formatPrice(product.price, locale)
            )}
          </div>

          <p className="mt-3 text-xs text-mocha">
            {inStock
              ? locale === "he"
                ? `${product.stock} יחידות במלאי`
                : `${product.stock} in stock`
              : locale === "he"
                ? "אזל מהמלאי"
                : "Out of stock"}
          </p>

          {inStock && (
            <div className="mt-6 flex items-center gap-4">
              <p className="text-[0.65rem] uppercase tracking-luxury text-mocha">
                {locale === "he" ? "כמות" : "Qty"}
              </p>
              <div className="flex items-center border border-stone/30">
                <button
                  type="button"
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="px-3 py-2 text-mocha hover:text-ink"
                >
                  <Minus className="h-3.5 w-3.5" strokeWidth={1.25} />
                </button>
                <span className="w-8 text-center text-sm">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty(Math.min(maxQty, qty + 1))}
                  className="px-3 py-2 text-mocha hover:text-ink"
                >
                  <Plus className="h-3.5 w-3.5" strokeWidth={1.25} />
                </button>
              </div>
            </div>
          )}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              variant="solid"
              className="flex-1"
              disabled={!inStock}
              onClick={() => addToCart(product.slug, qty)}
            >
              {t.common.addToCart}
            </Button>
            <Button href={lp("/checkout")} variant="outline" className="flex-1" disabled={!inStock}>
              {t.common.buyNow}
            </Button>
          </div>

          <div className="mt-4 flex gap-6">
            <button
              type="button"
              onClick={() => toggleWishlist(product.slug)}
              className={cn(
                "flex items-center gap-2 text-[0.65rem] uppercase tracking-luxury transition-colors hover:text-gold",
                isWished(product.slug) && "text-gold",
              )}
            >
              <Heart
                className="h-3.5 w-3.5"
                fill={isWished(product.slug) ? "currentColor" : "none"}
                strokeWidth={1.25}
              />
              {t.common.wishlist}
            </button>
            <button
              type="button"
              className="flex items-center gap-2 text-[0.65rem] uppercase tracking-luxury text-mocha transition-colors hover:text-gold"
              onClick={() => {
                if (typeof navigator !== "undefined" && navigator.share) {
                  void navigator.share({
                    title: product.name[locale],
                    url: window.location.href,
                  });
                }
              }}
            >
              <Share2 className="h-3.5 w-3.5" strokeWidth={1.25} />
              {locale === "he" ? "שיתוף" : "Share"}
            </button>
          </div>

          <div className="mt-10 border-t border-stone/15">
            {accordionKeys.map(({ id, he, en }) => (
              <div key={id} className="border-b border-stone/15">
                <button
                  type="button"
                  onClick={() => setOpenAccordion(openAccordion === id ? null : id)}
                  className="flex w-full items-center justify-between py-4 text-[0.65rem] uppercase tracking-luxury text-ink"
                >
                  {locale === "he" ? he : en}
                  <span className="text-gold">{openAccordion === id ? "−" : "+"}</span>
                </button>
                {openAccordion === id && (
                  <p className="whitespace-pre-line pb-4 text-sm leading-relaxed text-mocha">
                    {accordionContent[id]}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20 border-t border-stone/15 pt-16">
          <h2 className="mb-10 text-center font-serif text-2xl font-light text-ink md:text-3xl">
            {locale === "he" ? "מוצרים קשורים" : "Related Products"}
          </h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}
    </Container>
  );
}
