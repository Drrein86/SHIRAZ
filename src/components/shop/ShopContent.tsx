"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/provider";
import type { Product, Category } from "@/lib/data";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCard } from "@/components/product/ProductCard";
import { cn } from "@/lib/utils";

type SortKey = "new" | "price-asc" | "price-desc" | "name";

export function ShopContent({
  products: initialProducts,
  categories,
  categorySlug,
}: {
  products: Product[];
  categories: Category[];
  categorySlug?: string;
}) {
  const { locale, t } = useI18n();
  const [sort, setSort] = useState<SortKey>("new");
  const [filter, setFilter] = useState<string>("all");

  let items = categorySlug
    ? initialProducts.filter((p) => p.category === categorySlug)
    : initialProducts;

  if (filter !== "all") {
    items = items.filter((p) => p.category === filter);
  }

  items = [...items].sort((a, b) => {
    if (sort === "price-asc") return a.price - b.price;
    if (sort === "price-desc") return b.price - a.price;
    if (sort === "name") return a.name[locale].localeCompare(b.name[locale]);
    return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
  });

  const categoryName = categorySlug
    ? categories.find((c) => c.slug === categorySlug)?.name[locale]
    : undefined;

  return (
    <Container className="py-12 md:py-16">
      <SectionHeading
        eyebrow={t.nav.shop}
        title={categoryName ?? t.featured.title}
        subtitle={t.featured.subtitle}
        align="start"
      />

      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-stone/15 pb-6">
        <div className="flex flex-wrap gap-2">
          <FilterChip active={filter === "all"} onClick={() => setFilter("all")} label={locale === "he" ? "הכל" : "All"} />
          {categories.map((cat) => (
            <FilterChip
              key={cat.slug}
              active={filter === cat.slug}
              onClick={() => setFilter(cat.slug)}
              label={cat.name[locale]}
            />
          ))}
        </div>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as SortKey)}
          className="border border-stone/30 bg-ivory px-3 py-2 text-[0.65rem] uppercase tracking-luxury text-ink outline-none"
        >
          <option value="new">{t.common.new}</option>
          <option value="price-asc">↑</option>
          <option value="price-desc">↓</option>
          <option value="name">A-Z</option>
        </select>
      </div>

      <div className="grid grid-cols-1 gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </Container>
  );
}

function FilterChip({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "px-3 py-1.5 text-[0.6rem] uppercase tracking-luxury transition-colors",
        active
          ? "bg-ink text-ivory"
          : "bg-cream text-mocha hover:bg-sand",
      )}
    >
      {label}
    </button>
  );
}
