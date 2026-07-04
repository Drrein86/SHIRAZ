"use client";

import { useState, useEffect } from "react";
import { saveProduct } from "@/app/admin/(panel)/products/actions";
import type { ProductStatus } from "@prisma/client";
import { ImageUploadField } from "@/components/admin/ImageUploadField";

type Category = { id: string; nameHe: string };

type Initial = {
  id?: string;
  slug: string;
  sku: string;
  nameHe: string;
  nameEn: string;
  materialHe: string;
  materialEn: string;
  descriptionHe: string;
  descriptionEn: string;
  price: number;
  compareAt: number | null;
  stock: number;
  categoryId: string;
  status: ProductStatus;
  isNew: boolean;
  isFeatured: boolean;
  isSale: boolean;
  imageUrl: string;
  hoverImageUrl: string;
};

const inputClass =
  "mt-1 w-full border border-black/10 bg-white px-3 py-2 text-sm outline-none focus:border-[#b4915c]";

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s\u0590-\u05FF-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

export function ProductForm({
  categories,
  initial,
}: {
  categories: Category[];
  initial?: Initial;
}) {
  const isEdit = !!initial?.id;
  const [nameHe, setNameHe] = useState(initial?.nameHe ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [sku, setSku] = useState(initial?.sku ?? "");
  const [autoSlug, setAutoSlug] = useState(!isEdit);
  const [imageUrl, setImageUrl] = useState(initial?.imageUrl ?? "");
  const [hoverImageUrl, setHoverImageUrl] = useState(initial?.hoverImageUrl ?? "");

  useEffect(() => {
    if (autoSlug && nameHe) {
      setSlug(slugify(nameHe) || slug);
    }
  }, [nameHe, autoSlug, slug]);

  useEffect(() => {
    if (autoSlug && !isEdit && nameHe && !sku) {
      const prefix = "SH";
      const code = slugify(nameHe).slice(0, 6).toUpperCase().replace(/-/g, "") || "NEW";
      setSku(`${prefix}-${code}-${Date.now().toString(36).slice(-4).toUpperCase()}`);
    }
  }, [nameHe, autoSlug, isEdit, sku]);

  return (
    <form action={saveProduct} className="mt-6 max-w-3xl space-y-8">
      {initial?.id && <input type="hidden" name="id" value={initial.id} />}

      <section className="rounded border border-black/8 bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-sm font-medium">פרטים בסיסיים</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="שם המוצר (עברית)" name="nameHe" value={nameHe} onChange={setNameHe} required />
          <Field label="Product Name (English)" name="nameEn" defaultValue={initial?.nameEn} required />
          <div>
            <label className="text-xs uppercase tracking-wider text-[#9a9184]">
              Slug (כתובת URL)
            </label>
            <input
              name="slug"
              value={slug}
              onChange={(e) => {
                setAutoSlug(false);
                setSlug(e.target.value);
              }}
              required
              className={inputClass}
            />
            {!isEdit && (
              <button
                type="button"
                onClick={() => setAutoSlug(true)}
                className="mt-1 text-xs text-[#b4915c] hover:underline"
              >
                יצירה אוטומטית מהשם
              </button>
            )}
          </div>
          <Field label="SKU" name="sku" value={sku} onChange={setSku} required />
        </div>
      </section>

      <section className="rounded border border-black/8 bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-sm font-medium">מחיר ומלאי</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="מחיר (₪)" name="price" type="number" defaultValue={initial?.price} required />
          <Field label="מחיר לפני מבצע" name="compareAt" type="number" defaultValue={initial?.compareAt ?? ""} />
          <Field label="כמות במלאי" name="stock" type="number" defaultValue={initial?.stock ?? 0} required />
        </div>
      </section>

      <section className="rounded border border-black/8 bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-sm font-medium">קטגוריה וחומר</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="חומר (עברית)" name="materialHe" defaultValue={initial?.materialHe} required />
          <Field label="Material (English)" name="materialEn" defaultValue={initial?.materialEn} required />
          <div>
            <label className="text-xs uppercase tracking-wider text-[#9a9184]">קטגוריה</label>
            <select name="categoryId" defaultValue={initial?.categoryId} required className={inputClass}>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.nameHe}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs uppercase tracking-wider text-[#9a9184]">סטטוס בחנות</label>
            <select name="status" defaultValue={initial?.status ?? "PUBLISHED"} className={inputClass}>
              <option value="PUBLISHED">מפורסם — מוצג בחנות</option>
              <option value="DRAFT">טיוטה — לא מוצג</option>
              <option value="HIDDEN">מוסתר</option>
            </select>
          </div>
        </div>
      </section>

      <section className="rounded border border-black/8 bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-sm font-medium">תיאור</h2>
        <div className="grid gap-4">
          <TextArea label="תיאור (עברית)" name="descriptionHe" defaultValue={initial?.descriptionHe} />
          <TextArea label="Description (English)" name="descriptionEn" defaultValue={initial?.descriptionEn} />
        </div>
      </section>

      <section className="rounded border border-black/8 bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-sm font-medium">תמונות</h2>
        <p className="mb-4 text-xs text-[#9a9184]">
          העלו תמונה ל-Cloudinary או הדביקו URL מלא
        </p>
        <div className="grid gap-6 sm:grid-cols-2">
          <ImageUploadField label="תמונה ראשית" name="imageUrl" value={imageUrl} onChange={setImageUrl} />
          <ImageUploadField label="תמונת Hover" name="hoverImageUrl" value={hoverImageUrl} onChange={setHoverImageUrl} />
        </div>
      </section>

      <section className="rounded border border-black/8 bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-sm font-medium">תגיות</h2>
        <div className="flex flex-wrap gap-6">
          <Checkbox label="מוצר חדש" name="isNew" defaultChecked={initial?.isNew} />
          <Checkbox label="מוצר מומלץ (דף הבית)" name="isFeatured" defaultChecked={initial?.isFeatured} />
          <Checkbox label="במבצע" name="isSale" defaultChecked={initial?.isSale} />
        </div>
      </section>

      <div className="flex gap-3">
        <button
          type="submit"
          className="bg-[#14110d] px-8 py-3 text-xs uppercase tracking-wider text-white hover:opacity-90"
        >
          {isEdit ? "שמירת שינויים" : "הוספה לחנות"}
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  defaultValue,
  value,
  onChange,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  defaultValue?: string | number | null;
  value?: string;
  onChange?: (v: string) => void;
  required?: boolean;
}) {
  return (
    <label>
      <span className="text-xs uppercase tracking-wider text-[#9a9184]">{label}</span>
      <input
        name={name}
        type={type}
        value={value}
        defaultValue={value === undefined ? (defaultValue ?? undefined) : undefined}
        onChange={onChange ? (e) => onChange(e.target.value) : undefined}
        required={required}
        className={inputClass}
      />
    </label>
  );
}

function TextArea({
  label,
  name,
  defaultValue,
}: {
  label: string;
  name: string;
  defaultValue?: string;
}) {
  return (
    <label>
      <span className="text-xs uppercase tracking-wider text-[#9a9184]">{label}</span>
      <textarea
        name={name}
        rows={3}
        defaultValue={defaultValue}
        className={inputClass}
      />
    </label>
  );
}

function Checkbox({
  label,
  name,
  defaultChecked,
}: {
  label: string;
  name: string;
  defaultChecked?: boolean;
}) {
  return (
    <label className="flex items-center gap-2 text-sm">
      <input type="checkbox" name={name} defaultChecked={defaultChecked} />
      {label}
    </label>
  );
}
