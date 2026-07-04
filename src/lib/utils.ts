import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}

type ImageOpts = { w?: number; h?: number; q?: number };

/** Resolve product/media URLs — Cloudinary, full URL, or legacy Unsplash id. */
export function mediaUrl(
  src: string,
  { w = 1200, h, q = 80 }: ImageOpts = {},
): string {
  if (!src) return "";

  if (src.startsWith("http://") || src.startsWith("https://")) {
    if (src.includes("res.cloudinary.com")) {
      return cloudinaryTransform(src, { w, h, q });
    }
    return src;
  }

  return unsplashLegacy(src, { w, h, q });
}

/** @deprecated Use mediaUrl — kept for existing imports */
export const unsplash = mediaUrl;

function cloudinaryTransform(url: string, { w, h, q }: ImageOpts): string {
  const marker = "/upload/";
  const idx = url.indexOf(marker);
  if (idx === -1) return url;

  const transform = `w_${w}${h ? `,h_${h}` : ""},c_fill,q_${q},f_auto`;
  const rest = url.slice(idx + marker.length);

  if (rest.startsWith("w_")) {
    const slash = rest.indexOf("/");
    return `${url.slice(0, idx + marker.length)}${transform}${rest.slice(slash)}`;
  }

  return `${url.slice(0, idx + marker.length)}${transform}/${rest}`;
}

function unsplashLegacy(
  id: string,
  { w = 1200, h, q = 80 }: ImageOpts,
): string {
  const params = new URLSearchParams({
    auto: "format",
    fit: "crop",
    w: String(w),
    q: String(q),
  });
  if (h) params.set("h", String(h));
  return `https://images.unsplash.com/${id}?${params.toString()}`;
}

export function formatPrice(
  amount: number,
  locale: "he" | "en",
  currency = locale === "he" ? "₪" : "$",
): string {
  const formatted = new Intl.NumberFormat(locale === "he" ? "he-IL" : "en-US", {
    maximumFractionDigits: 0,
  }).format(amount);
  return locale === "he" ? `${formatted} ${currency}` : `${currency}${formatted}`;
}
