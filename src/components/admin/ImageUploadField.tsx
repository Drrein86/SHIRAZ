"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Upload } from "lucide-react";
import { mediaUrl } from "@/lib/utils";

export function ImageUploadField({
  label,
  name,
  value,
  onChange,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const previewSrc = value ? mediaUrl(value, { w: 300, h: 375 }) : "";

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", "shiraz/products");

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Upload failed");
      onChange(data.url);
    } catch {
      setError("שגיאה בהעלאה — ודאו ש-Cloudinary מוגדר");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div>
      <label>
        <span className="text-xs uppercase tracking-wider text-[#9a9184]">{label}</span>
        <input
          name={name}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required
          className="mt-1 w-full border border-black/10 bg-white px-3 py-2 text-sm outline-none focus:border-[#b4915c]"
          placeholder="Cloudinary URL או העלאה"
        />
      </label>

      <div className="mt-2 flex items-center gap-2">
        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          className="flex items-center gap-2 border border-black/10 px-3 py-1.5 text-xs hover:border-[#b4915c] disabled:opacity-50"
        >
          <Upload className="h-3.5 w-3.5" />
          {uploading ? "מעלה..." : "העלאה ל-Cloudinary"}
        </button>
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={handleUpload} />
      </div>

      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}

      {previewSrc && (
        <div className="relative mt-3 aspect-[4/5] w-full max-w-[160px] overflow-hidden bg-[#f3eee6]">
          <Image src={previewSrc} alt="" fill sizes="160px" className="object-cover" unoptimized={value.includes("cloudinary")} />
        </div>
      )}
    </div>
  );
}
