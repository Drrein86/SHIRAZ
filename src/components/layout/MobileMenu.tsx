"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, Search, User, Heart, ShoppingBag, Share2, Globe } from "lucide-react";
import { useI18n, localePath } from "@/i18n/provider";
import { locales, localeLabels } from "@/i18n/config";
import { cn } from "@/lib/utils";

const navItems = [
  { key: "shop", href: "/shop" },
  { key: "collections", href: "/collections" },
  { key: "about", href: "/about" },
  { key: "journal", href: "/journal" },
  { key: "piercing", href: "/piercing" },
  { key: "contact", href: "/contact" },
] as const;

export type SocialCms = {
  instagram: string;
  facebook: string;
};

export function MobileMenu({
  open,
  onClose,
  social,
}: {
  open: boolean;
  onClose: () => void;
  social: SocialCms;
}) {
  const { locale, t } = useI18n();
  const lp = (path: string) => localePath(locale, path);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-[60] bg-ink/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            className="fixed inset-y-0 start-0 z-[70] flex w-[min(100vw,22rem)] flex-col bg-ivory shadow-2xl"
            initial={{ x: locale === "he" ? "100%" : "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: locale === "he" ? "100%" : "-100%" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between border-b border-stone/15 px-6 py-5">
              <span className="font-display text-lg tracking-[0.3em]">SHIRAZ</span>
              <button type="button" onClick={onClose} aria-label={t.common.close}>
                <X className="h-5 w-5" strokeWidth={1.25} />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-6 py-8">
              {navItems.map(({ key, href }, i) => (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <Link
                    href={lp(href)}
                    onClick={onClose}
                    className="block border-b border-stone/10 py-4 font-serif text-2xl font-light text-ink transition-colors hover:text-gold"
                  >
                    {t.nav[key]}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="border-t border-stone/15 px-6 py-6">
              <div className="mb-6 flex gap-5">
                <Link href={lp("/search")} onClick={onClose} aria-label={t.common.search}>
                  <Search className="h-5 w-5" strokeWidth={1.25} />
                </Link>
                <Link href={lp("/account")} onClick={onClose} aria-label={t.common.account}>
                  <User className="h-5 w-5" strokeWidth={1.25} />
                </Link>
                <Link href={lp("/wishlist")} onClick={onClose} aria-label={t.common.wishlist}>
                  <Heart className="h-5 w-5" strokeWidth={1.25} />
                </Link>
                <Link href={lp("/cart")} onClick={onClose} aria-label={t.common.cart}>
                  <ShoppingBag className="h-5 w-5" strokeWidth={1.25} />
                </Link>
              </div>

              <p className="mb-3 text-[0.65rem] uppercase tracking-luxury text-stone">
                {t.side.language}
              </p>
              <div className="mb-6 flex gap-3">
                {locales.map((l) => (
                  <Link
                    key={l}
                    href={`/${l}`}
                    onClick={onClose}
                    className={cn(
                      "text-xs uppercase tracking-wider",
                      l === locale ? "text-gold" : "text-mocha hover:text-ink",
                    )}
                  >
                    {localeLabels[l]}
                  </Link>
                ))}
              </div>

              <div className="flex gap-4 text-mocha">
                <a href={social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <Share2 className="h-4 w-4" strokeWidth={1.25} />
                </a>
                <a href={social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                  <Globe className="h-4 w-4" strokeWidth={1.25} />
                </a>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
