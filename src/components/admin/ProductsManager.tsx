"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, Plus, Pencil, Eye, EyeOff } from "lucide-react";
import { formatPrice, unsplash, cn } from "@/lib/utils";
import { toggleProductStatus } from "@/app/admin/(panel)/products/actions";

type ProductRow = {
  id: string;
  slug: string;
  sku: string;
  nameHe: string;
  price: number;
  stock: number;
  status: string;
  isNew: boolean;
  isFeatured: boolean;
  category: { nameHe: string };
  images: { url: string; isHover: boolean }[];
};

const statusLabels: Record<string, string> = {
  PUBLISHED: "מפורסם",
  DRAFT: "טיוטה",
  HIDDEN: "מוסתר",
};

export function ProductsManager({
  products,
  saved,
}: {
  products: ProductRow[];
  saved?: boolean;
}) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");

  const categories = useMemo(
    () => [...new Set(products.map((p) => p.category.nameHe))],
    [products],
  );

  const filtered = products.filter((p) => {
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      p.nameHe.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      p.slug.toLowerCase().includes(q);
    const matchesStatus = statusFilter === "all" || p.status === statusFilter;
    const matchesCategory =
      categoryFilter === "all" || p.category.nameHe === categoryFilter;
    return matchesQuery && matchesStatus && matchesCategory;
  });

  const lowStock = products.filter((p) => p.stock > 0 && p.stock <= 3).length;
  const outOfStock = products.filter((p) => p.stock === 0).length;

  return (
    <div>
      {saved && (
        <div className="mb-4 rounded border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
          המוצר נשמר בהצלחה
        </div>
      )}

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl">ניהול מוצרים</h1>
          <p className="mt-1 text-sm text-[#6f6557]">
            {products.length} מוצרים · {lowStock > 0 && `${lowStock} מלאי נמוך · `}
            {outOfStock > 0 && `${outOfStock} אזלו`}
          </p>
        </div>
        <Link
          href="/admin/products/new"
          className="inline-flex items-center gap-2 bg-[#14110d] px-5 py-2.5 text-xs uppercase tracking-wider text-white hover:opacity-90"
        >
          <Plus className="h-3.5 w-3.5" />
          מוצר חדש
        </Link>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <div className="relative min-w-[200px] flex-1">
          <Search className="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9a9184]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="חיפוש לפי שם, SKU..."
            className="w-full border border-black/10 bg-white py-2.5 ps-9 pe-3 text-sm outline-none focus:border-[#b4915c]"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border border-black/10 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#b4915c]"
        >
          <option value="all">כל הסטטוסים</option>
          <option value="PUBLISHED">מפורסם</option>
          <option value="DRAFT">טיוטה</option>
          <option value="HIDDEN">מוסתר</option>
        </select>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="border border-black/10 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#b4915c]"
        >
          <option value="all">כל הקטגוריות</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div className="mt-6 overflow-x-auto rounded border border-black/8 bg-white shadow-sm">
        {filtered.length === 0 ? (
          <p className="p-8 text-center text-sm text-[#9a9184]">לא נמצאו מוצרים</p>
        ) : (
          <table className="w-full min-w-[800px] text-sm">
            <thead>
              <tr className="border-b border-black/5 text-start text-xs uppercase tracking-wider text-[#9a9184]">
                <th className="px-4 py-3">מוצר</th>
                <th className="px-4 py-3">SKU</th>
                <th className="px-4 py-3">קטגוריה</th>
                <th className="px-4 py-3">מחיר</th>
                <th className="px-4 py-3">מלאי</th>
                <th className="px-4 py-3">סטטוס</th>
                <th className="px-4 py-3">פעולות</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => {
                const img = p.images.find((i) => !i.isHover) ?? p.images[0];
                return (
                  <tr key={p.id} className="border-b border-black/5 hover:bg-[#f8f7f4]">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="relative h-12 w-10 shrink-0 overflow-hidden bg-[#f3eee6]">
                          {img && (
                            <Image
                              src={unsplash(img.url, { w: 80, h: 100 })}
                              alt={p.nameHe}
                              fill
                              sizes="40px"
                              className="object-cover"
                            />
                          )}
                        </div>
                        <div>
                          <p className="font-medium">{p.nameHe}</p>
                          <div className="mt-0.5 flex gap-1">
                            {p.isNew && (
                              <span className="text-[0.6rem] text-[#b4915c]">חדש</span>
                            )}
                            {p.isFeatured && (
                              <span className="text-[0.6rem] text-[#9a9184]">מומלץ</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-[#9a9184]">{p.sku}</td>
                    <td className="px-4 py-3">{p.category.nameHe}</td>
                    <td className="px-4 py-3">{formatPrice(p.price, "he")}</td>
                    <td className="px-4 py-3">
                      <StockBadge stock={p.stock} />
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={p.status} />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <Link
                          href={`/admin/products/${p.id}/edit`}
                          className="inline-flex items-center gap-1 text-[#b4915c] hover:underline"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          עריכה
                        </Link>
                        <form action={toggleProductStatus.bind(null, p.id)}>
                          <button
                            type="submit"
                            className="inline-flex items-center gap-1 text-[#9a9184] hover:text-[#14110d]"
                            title={p.status === "PUBLISHED" ? "הסתר" : "פרסם"}
                          >
                            {p.status === "PUBLISHED" ? (
                              <EyeOff className="h-3.5 w-3.5" />
                            ) : (
                              <Eye className="h-3.5 w-3.5" />
                            )}
                          </button>
                        </form>
                        <Link
                          href={`/he/product/${p.slug}`}
                          target="_blank"
                          className="text-[#9a9184] hover:text-[#b4915c]"
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

function StockBadge({ stock }: { stock: number }) {
  if (stock === 0) {
    return (
      <span className="rounded bg-red-100 px-2 py-0.5 text-xs text-red-700">אזל</span>
    );
  }
  if (stock <= 3) {
    return (
      <span className="rounded bg-amber-100 px-2 py-0.5 text-xs text-amber-800">
        {stock} · נמוך
      </span>
    );
  }
  return <span>{stock}</span>;
}

function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={cn(
        "rounded px-2 py-0.5 text-xs",
        status === "PUBLISHED" && "bg-green-100 text-green-800",
        status === "DRAFT" && "bg-gray-100 text-gray-600",
        status === "HIDDEN" && "bg-red-50 text-red-600",
      )}
    >
      {statusLabels[status] ?? status}
    </span>
  );
}
