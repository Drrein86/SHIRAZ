"use client";

import { removeProduct } from "@/app/admin/(panel)/products/actions";

export function DeleteProductButton({ id }: { id: string }) {
  return (
    <form
      action={removeProduct.bind(null, id)}
      className="mt-6"
      onSubmit={(e) => {
        if (!confirm("למחוק את המוצר?")) e.preventDefault();
      }}
    >
      <button type="submit" className="text-xs text-red-600 hover:underline">
        מחק מוצר
      </button>
    </form>
  );
}
