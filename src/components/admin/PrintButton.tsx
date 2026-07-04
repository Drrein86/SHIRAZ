"use client";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="bg-[#14110d] px-6 py-2 text-xs uppercase tracking-wider text-white"
    >
      הדפסה
    </button>
  );
}
