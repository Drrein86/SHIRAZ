"use client";

import { useState } from "react";
import { saveArticle } from "@/app/admin/(panel)/articles/actions";
import { ImageUploadField } from "@/components/admin/ImageUploadField";

type Initial = {
  id?: string;
  slug: string;
  titleHe: string;
  titleEn: string;
  excerptHe: string;
  excerptEn: string;
  contentHe: string;
  contentEn: string;
  categoryHe: string;
  categoryEn: string;
  image: string;
  readingMinutes: number;
};

const inputClass =
  "mt-1 w-full border border-black/10 bg-white px-3 py-2 text-sm outline-none focus:border-[#b4915c]";

export function ArticleForm({ initial }: { initial?: Initial }) {
  const [image, setImage] = useState(initial?.image ?? "");

  return (
    <form action={saveArticle} className="max-w-3xl space-y-5">
      {initial?.id && <input type="hidden" name="id" value={initial.id} />}

      <div className="grid gap-4 sm:grid-cols-2">
        <label>
          <span className="text-xs text-[#9a9184]">Slug</span>
          <input name="slug" defaultValue={initial?.slug} required className={inputClass} />
        </label>
        <label>
          <span className="text-xs text-[#9a9184]">זמן קריאה (דקות)</span>
          <input
            name="readingMinutes"
            type="number"
            min={1}
            defaultValue={initial?.readingMinutes ?? 3}
            className={inputClass}
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label>
          <span className="text-xs text-[#9a9184]">כותרת (עברית)</span>
          <input name="titleHe" defaultValue={initial?.titleHe} required className={inputClass} />
        </label>
        <label>
          <span className="text-xs text-[#9a9184]">Title (English)</span>
          <input name="titleEn" defaultValue={initial?.titleEn} required className={inputClass} />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label>
          <span className="text-xs text-[#9a9184]">תקציר (עברית)</span>
          <textarea
            name="excerptHe"
            defaultValue={initial?.excerptHe}
            rows={3}
            required
            className={inputClass}
          />
        </label>
        <label>
          <span className="text-xs text-[#9a9184]">Excerpt (English)</span>
          <textarea
            name="excerptEn"
            defaultValue={initial?.excerptEn}
            rows={3}
            required
            className={inputClass}
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label>
          <span className="text-xs text-[#9a9184]">תוכן מלא (עברית)</span>
          <textarea
            name="contentHe"
            defaultValue={initial?.contentHe}
            rows={8}
            className={inputClass}
          />
        </label>
        <label>
          <span className="text-xs text-[#9a9184]">Full content (English)</span>
          <textarea
            name="contentEn"
            defaultValue={initial?.contentEn}
            rows={8}
            className={inputClass}
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label>
          <span className="text-xs text-[#9a9184]">קטגוריה (עברית)</span>
          <input name="categoryHe" defaultValue={initial?.categoryHe} required className={inputClass} />
        </label>
        <label>
          <span className="text-xs text-[#9a9184]">Category (English)</span>
          <input name="categoryEn" defaultValue={initial?.categoryEn} required className={inputClass} />
        </label>
      </div>

      <ImageUploadField name="image" label="תמונת כיסוי" value={image} onChange={setImage} />

      <button
        type="submit"
        className="bg-[#14110d] px-6 py-2.5 text-xs uppercase tracking-wider text-white hover:opacity-90"
      >
        שמירה
      </button>
    </form>
  );
}

export function DeleteArticleButton({
  id,
  deleteAction,
}: {
  id: string;
  deleteAction: (id: string) => Promise<void>;
}) {
  return (
    <form
      action={async () => {
        if (confirm("למחוק מאמר זה?")) await deleteAction(id);
      }}
    >
      <button type="submit" className="text-xs text-red-600 hover:underline">
        מחיקה
      </button>
    </form>
  );
}
