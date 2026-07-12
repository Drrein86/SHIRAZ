"use client";

import { useState } from "react";
import type { ContentFieldType } from "@/lib/db/content";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import { saveContent } from "@/app/admin/(panel)/content/actions";

type ContentItem = {
  key: string;
  labelHe: string;
  valueHe: string;
  valueEn: string;
};

export function ContentFieldForm({
  item,
  fieldType,
  hint,
}: {
  item: ContentItem;
  fieldType: ContentFieldType;
  hint?: string;
}) {
  const [valueHe, setValueHe] = useState(item.valueHe);
  const [valueEn, setValueEn] = useState(item.valueEn);

  const inputClass =
    "mt-1 w-full border border-black/10 px-3 py-2 text-sm outline-none focus:border-[#b4915c]";

  return (
    <form
      action={saveContent}
      className="rounded border border-black/8 bg-white p-5 shadow-sm"
    >
      <input type="hidden" name="key" value={item.key} />
      <p className="mb-1 text-sm font-medium">{item.labelHe}</p>
      {hint && <p className="mb-3 text-xs text-[#9a9184]">{hint}</p>}

      <div className="grid gap-3 sm:grid-cols-2">
        {fieldType === "image" ? (
          <>
            <ImageUploadField
              label="עברית"
              name="valueHe"
              value={valueHe}
              onChange={setValueHe}
            />
            <ImageUploadField
              label="English"
              name="valueEn"
              value={valueEn}
              onChange={setValueEn}
            />
          </>
        ) : fieldType === "textarea" || fieldType === "json" ? (
          <>
            <label>
              <span className="text-xs text-[#9a9184]">עברית</span>
              <textarea
                name="valueHe"
                defaultValue={item.valueHe}
                rows={fieldType === "json" ? 10 : 6}
                className={inputClass}
              />
            </label>
            <label>
              <span className="text-xs text-[#9a9184]">English</span>
              <textarea
                name="valueEn"
                defaultValue={item.valueEn}
                rows={fieldType === "json" ? 10 : 6}
                className={inputClass}
              />
            </label>
          </>
        ) : (
          <>
            <label>
              <span className="text-xs text-[#9a9184]">עברית</span>
              <input
                name="valueHe"
                type={fieldType === "email" ? "email" : "text"}
                defaultValue={item.valueHe}
                className={inputClass}
              />
            </label>
            <label>
              <span className="text-xs text-[#9a9184]">English</span>
              <input
                name="valueEn"
                type={fieldType === "email" ? "email" : "text"}
                defaultValue={item.valueEn}
                className={inputClass}
              />
            </label>
          </>
        )}
      </div>

      <button
        type="submit"
        className="mt-3 bg-[#14110d] px-5 py-2 text-xs uppercase tracking-wider text-white hover:opacity-90"
      >
        שמירה
      </button>
    </form>
  );
}
