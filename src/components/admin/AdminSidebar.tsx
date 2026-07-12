"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  FolderOpen,
  ShoppingCart,
  LogOut,
  ExternalLink,
  FileText,
  Users,
  Mail,
  Newspaper,
  BookOpen,
} from "lucide-react";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/admin", label: "דשבורד", icon: LayoutDashboard, exact: true },
  { href: "/admin/products", label: "מוצרים", icon: Package },
  { href: "/admin/categories", label: "קטגוריות", icon: FolderOpen },
  { href: "/admin/orders", label: "הזמנות", icon: ShoppingCart },
  { href: "/admin/customers", label: "לקוחות", icon: Users },
  { href: "/admin/articles", label: "מאמרים", icon: BookOpen },
  { href: "/admin/messages", label: "הודעות", icon: Mail },
  { href: "/admin/newsletter", label: "Newsletter", icon: Newspaper },
  { href: "/admin/content", label: "תוכן האתר", icon: FileText },
];

export function AdminSidebar({
  email,
  ownerName,
  logoutAction,
}: {
  email: string;
  ownerName: string;
  logoutAction: () => Promise<void>;
}) {
  const pathname = usePathname();

  return (
    <aside className="flex w-56 shrink-0 flex-col border-e border-black/10 bg-[#14110d] text-white/80">
      <div className="border-b border-white/10 px-5 py-6">
        <Link href="/admin" className="font-serif text-lg tracking-[0.2em] text-white">
          SHIRAZ
        </Link>
        <p className="mt-1 text-[0.6rem] uppercase tracking-widest text-[#b4915c]">
          ניהול החנות
        </p>
      </div>

      <nav className="flex-1 space-y-0.5 p-3">
        {nav.map(({ href, label, icon: Icon, exact }) => {
          const active = exact ? pathname === href : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded px-3 py-2.5 text-sm transition-colors",
                active
                  ? "bg-white/10 text-white"
                  : "text-white/60 hover:bg-white/5 hover:text-white",
              )}
            >
              <Icon className="h-4 w-4" strokeWidth={1.25} />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/10 p-4">
        <p className="text-xs font-medium text-white/70">{ownerName}</p>
        <p className="truncate text-xs text-white/40">{email}</p>
        <Link
          href="/he"
          target="_blank"
          className="mt-3 flex items-center gap-2 text-xs text-white/50 hover:text-[#b4915c]"
        >
          <ExternalLink className="h-3 w-3" />
          צפייה באתר
        </Link>
        <form action={logoutAction} className="mt-3">
          <button
            type="submit"
            className="flex items-center gap-2 text-xs text-white/50 hover:text-white"
          >
            <LogOut className="h-3 w-3" />
            יציאה
          </button>
        </form>
      </div>
    </aside>
  );
}
