"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, Minus, Plus, Share2 } from "lucide-react";
import { useI18n, localePath } from "@/i18n/provider";
import { useStore } from "@/lib/store";
import type { Product } from "@/lib/data";
import { formatPrice, unsplash, cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ProductCard } from "@/components/product/ProductCard";

const materials = [
  { id: "gold", he: "זהב 14K", en: "14K Gold" },
  { id: "silver", he: "כסף 925", en: "925 Silver" },
];

const sizes = ["XS", "S", "M", "L"];

const accordionKeys = [
  { id: "description", he: "תיאור", en: "Description" },
  { id: "materials", he: "חומרים", en: "Materials" },
  { id: "shipping", he: "משלוחים", en: "Shipping" },
  { id: "care", he: "טיפול", en: "Care" },
] as const;

export function ProductDetail({
  product,
  related,
}: {
  product: Product;
  related: Product[];
}) {
  const { locale, t } = useI18n();
  const { addToCart, toggleWishlist, isWished } = useStore();
  const [activeImage, setActiveImage] = useState(product.image);
  const [material, setMaterial] = useState("gold");
  const [size, setSize] = useState("M");
  const [qty, setQty] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<string | null>("description");
  const lp = (path: string) => localePath(locale, path);

  const images = [product.image, product.hoverImage, product.image];

  return (
    <Container className="py-10 md:py-16">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Gallery */}
        <div>
          <div className="relative aspect-square overflow-hidden bg-cream">
            <Image
              src={unsplash(activeImage, { w: 1000, h: 1000 })}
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
                key={i}
                type="button"
                onClick={() => setActiveImage(img)}
                className={cn(
                  "relative h-16 w-16 overflow-hidden border bg-cream transition-colors md:h-20 md:w-20",
                  activeImage === img ? "border-gold" : "border-transparent",
                )}
              >
                <Image
                  src={unsplash(img, { w: 160, h: 160 })}
                  alt=""
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Details */}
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

          {/* Material */}
          <div className="mt-8">
            <p className="mb-3 text-[0.65rem] uppercase tracking-luxury text-mocha">
              {locale === "he" ? "חומר" : "Material"}
            </p>
            <div className="flex gap-2">
              {materials.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMaterial(m.id)}
                  className={cn(
                    "border px-4 py-2 text-xs transition-colors",
                    material === m.id
                      ? "border-ink bg-ink text-ivory"
                      : "border-stone/30 text-mocha hover:border-ink",
                  )}
                >
                  {m[locale]}
                </button>
              ))}
            </div>
          </div>

          {/* Size */}
          <div className="mt-6">
            <p className="mb-3 text-[0.65rem] uppercase tracking-luxury text-mocha">
              {locale === "he" ? "מידה" : "Size"}
            </p>
            <div className="flex gap-2">
              {sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSize(s)}
                  className={cn(
                    "flex h-10 w-10 items-center justify-center border text-xs transition-colors",
                    size === s
                      ? "border-ink bg-ink text-ivory"
                      : "border-stone/30 text-mocha hover:border-ink",
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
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
                onClick={() => setQty(qty + 1)}
                className="px-3 py-2 text-mocha hover:text-ink"
              >
                <Plus className="h-3.5 w-3.5" strokeWidth={1.25} />
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              variant="solid"
              className="flex-1"
              onClick={() => addToCart(product.slug, qty)}
            >
              {t.common.addToCart}
            </Button>
            <Button href={lp("/checkout")} variant="outline" className="flex-1">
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
            >
              <Share2 className="h-3.5 w-3.5" strokeWidth={1.25} />
              Share
            </button>
          </div>

          {/* Accordion */}
          <div className="mt-10 border-t border-stone/15">
            {accordionKeys.map(({ id, he, en }) => (
              <div key={id} className="border-b border-stone/15">
                <button
                  type="button"
                  onClick={() =>
                    setOpenAccordion(openAccordion === id ? null : id)
                  }
                  className="flex w-full items-center justify-between py-4 text-[0.65rem] uppercase tracking-luxury text-ink"
                >
                  {locale === "he" ? he : en}
                  <span className="text-gold">{openAccordion === id ? "−" : "+"}</span>
                </button>
                {openAccordion === id && (
                  <p className="pb-4 text-sm leading-relaxed text-mocha">
                    {locale === "he"
                      ? "תכשיט בעבודת יד מזהב 14K או כסף 925. כל פריט עובר בדיקת איכות קפדנית לפני יציאה מהסטודיו."
                      : "Handcrafted piece in 14K gold or 925 silver. Each item undergoes rigorous quality inspection before leaving our atelier."}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Related */}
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
