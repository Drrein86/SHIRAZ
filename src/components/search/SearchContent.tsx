"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search } from "lucide-react";
import { useI18n, localePath } from "@/i18n/provider";
import { formatPrice, unsplash } from "@/lib/utils";
import { Container } from "@/components/ui/Container";

type SearchResult = {
  slug: string;
  name: string;
  category: string;
  price: number;
  image: string;
};

export function SearchContent() {
  const { locale, t } = useI18n();
  const lp = (path: string) => localePath(locale, path);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const fetchResults = useCallback(
    async (q: string) => {
      if (q.trim().length < 2) {
        setResults([]);
        return;
      }
      setLoading(true);
      try {
        const res = await fetch(
          `/api/search?q=${encodeURIComponent(q)}&locale=${locale}&limit=12`,
        );
        const data = await res.json();
        setResults(data.results ?? []);
      } catch {
        setResults([]);
      } finally {
        setLoading(false);
      }
    },
    [locale],
  );

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => fetchResults(query), 250);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [query, fetchResults]);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const showDropdown = open && query.trim().length >= 2;

  return (
    <Container className="py-12 md:py-16">
      <h1 className="mb-8 font-serif text-3xl font-light text-ink">{t.common.search}</h1>

      <div ref={containerRef} className="relative mb-10">
        <Search
          className="absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone"
          strokeWidth={1.25}
        />
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder={
            locale === "he" ? "חפשו תכשיטים..." : "Search jewelry..."
          }
          autoFocus
          autoComplete="off"
          className="w-full border border-stone/30 bg-cream py-4 ps-11 pe-4 text-sm outline-none focus:border-gold"
        />

        {showDropdown && (
          <div className="absolute inset-x-0 top-full z-20 mt-1 max-h-96 overflow-y-auto border border-stone/20 bg-ivory shadow-lg">
            {loading ? (
              <p className="px-4 py-3 text-sm text-mocha">
                {locale === "he" ? "מחפש..." : "Searching..."}
              </p>
            ) : results.length === 0 ? (
              <p className="px-4 py-3 text-sm text-mocha">
                {locale === "he" ? "לא נמצאו תוצאות" : "No results found"}
              </p>
            ) : (
              <ul>
                {results.map((product) => (
                  <li key={product.slug}>
                    <Link
                      href={lp(`/product/${product.slug}`)}
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-4 px-4 py-3 transition-colors hover:bg-cream"
                    >
                      <div className="relative h-12 w-12 shrink-0 overflow-hidden bg-cream">
                        <Image
                          src={unsplash(product.image, { w: 96, h: 96 })}
                          alt={product.name}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-ink">{product.name}</p>
                        <p className="text-xs text-mocha">
                          {product.category} · {formatPrice(product.price, locale)}
                        </p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      {query.trim().length >= 2 && !loading && (
        <p className="mb-6 text-sm text-mocha">
          {results.length}{" "}
          {locale === "he" ? "תוצאות" : "results"}
        </p>
      )}

      <ul className="divide-y divide-stone/15">
        {results.map((product) => (
          <li key={product.slug}>
            <Link
              href={lp(`/product/${product.slug}`)}
              className="flex items-center gap-4 py-4 transition-colors hover:bg-cream/50"
            >
              <div className="relative h-16 w-16 shrink-0 overflow-hidden bg-cream">
                <Image
                  src={unsplash(product.image, { w: 128, h: 128 })}
                  alt={product.name}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <div className="flex-1">
                <p className="font-serif text-lg text-ink">{product.name}</p>
                <p className="text-xs text-mocha">
                  {product.category} · {formatPrice(product.price, locale)}
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </Container>
  );
}
