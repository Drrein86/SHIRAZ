"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Search, User, Heart, ShoppingBag } from "lucide-react";
import { useI18n, localePath } from "@/i18n/provider";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { MobileMenu, type SocialCms } from "./MobileMenu";

const navItems = [
  { key: "shop", href: "/shop" },
  { key: "collections", href: "/collections" },
  { key: "about", href: "/about" },
  { key: "journal", href: "/journal" },
  { key: "piercing", href: "/piercing" },
  { key: "contact", href: "/contact" },
] as const;

export function Header({ social }: { social: SocialCms }) {
  const { locale, t } = useI18n();
  const { cartCount, wishlist } = useStore();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const lp = (path: string) => localePath(locale, path);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-stone/15 bg-ivory/95 backdrop-blur-md">
        <Container className="flex h-16 items-center justify-between gap-4 md:h-[4.5rem]">
          {/* Mobile menu trigger */}
          <button
            type="button"
            className="flex items-center gap-2 text-ink md:hidden"
            onClick={() => setMenuOpen(true)}
            aria-label={t.common.menu}
          >
            <Menu className="h-5 w-5" strokeWidth={1.25} />
          </button>

          {/* Desktop nav — start side */}
          <nav className="hidden flex-1 items-center gap-6 lg:flex">
            {navItems.map(({ key, href }) => (
              <Link
                key={key}
                href={lp(href)}
                className={cn(
                  "text-[0.65rem] uppercase tracking-luxury transition-colors duration-300 hover:text-gold",
                  pathname.includes(href) ? "text-gold" : "text-ink",
                )}
              >
                {t.nav[key]}
              </Link>
            ))}
          </nav>

          {/* Logo — center */}
          <Link
            href={lp("/")}
            className="absolute start-1/2 -translate-x-1/2 font-display text-xl tracking-[0.35em] text-ink md:text-2xl"
          >
            SHIRAZ
          </Link>

          {/* Icons — end side */}
          <div className="flex flex-1 items-center justify-end gap-4 md:gap-5">
            <Link
              href={lp("/search")}
              className="hidden text-ink transition-colors hover:text-gold sm:block"
              aria-label={t.common.search}
            >
              <Search className="h-[1.15rem] w-[1.15rem]" strokeWidth={1.25} />
            </Link>
            <Link
              href={lp("/account")}
              className="hidden text-ink transition-colors hover:text-gold sm:block"
              aria-label={t.common.account}
            >
              <User className="h-[1.15rem] w-[1.15rem]" strokeWidth={1.25} />
            </Link>
            <Link
              href={lp("/wishlist")}
              className="relative text-ink transition-colors hover:text-gold"
              aria-label={t.common.wishlist}
            >
              <Heart className="h-[1.15rem] w-[1.15rem]" strokeWidth={1.25} />
              {wishlist.length > 0 && (
                <span className="absolute -end-1.5 -top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-gold text-[0.55rem] text-ivory">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <Link
              href={lp("/cart")}
              className="relative text-ink transition-colors hover:text-gold"
              aria-label={t.common.cart}
            >
              <ShoppingBag className="h-[1.15rem] w-[1.15rem]" strokeWidth={1.25} />
              {cartCount > 0 && (
                <span className="absolute -end-1.5 -top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-gold text-[0.55rem] text-ivory">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </Container>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} social={social} />
    </>
  );
}
