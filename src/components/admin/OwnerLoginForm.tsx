"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { loginAdmin, type LoginState } from "@/app/admin/actions";

export function OwnerLoginForm({
  defaultEmail,
  showDevHint,
}: {
  defaultEmail: string;
  showDevHint?: boolean;
}) {
  const router = useRouter();
  const [state, formAction, pending] = useActionState<LoginState | null, FormData>(
    loginAdmin,
    null,
  );

  useEffect(() => {
    if (state?.success) {
      router.push("/admin/products");
      router.refresh();
    }
  }, [state, router]);

  return (
    <form action={formAction} className="space-y-5 rounded border border-white/10 bg-white/5 p-8 backdrop-blur">
      {state?.error && (
        <div className="rounded border border-red-400/30 bg-red-400/10 px-4 py-3 text-center text-sm text-red-300">
          {state.error}
        </div>
      )}

      <label className="block">
        <span className="text-xs uppercase tracking-wider text-white/50">אימייל</span>
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          defaultValue={defaultEmail}
          disabled={pending}
          className="mt-1.5 w-full border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none focus:border-[#b4915c] disabled:opacity-50"
        />
      </label>

      <label className="block">
        <span className="text-xs uppercase tracking-wider text-white/50">סיסמה</span>
        <input
          name="password"
          type="password"
          required
          autoComplete="current-password"
          placeholder="••••••••"
          disabled={pending}
          className="mt-1.5 w-full border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none focus:border-[#b4915c] disabled:opacity-50"
        />
      </label>

      <button
        type="submit"
        disabled={pending}
        className="w-full bg-white py-3.5 text-xs uppercase tracking-widest text-[#14110d] transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {pending ? "מתחבר..." : "כניסה לניהול החנות"}
      </button>

      {showDevHint && (
        <p className="text-center text-xs text-white/30">
          ברירת מחדל: admin@shiraz.co.il / shiraz-admin-2026
        </p>
      )}
    </form>
  );
}

export function OwnerLoginFooter() {
  return (
    <p className="mt-8 text-center">
      <Link href="/he" className="text-xs text-white/40 transition-colors hover:text-[#b4915c]">
        ← חזרה לאתר SHIRAZ
      </Link>
    </p>
  );
}
