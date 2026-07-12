"use client";

import Link from "next/link";
import { Share2, Globe } from "lucide-react";
import { useI18n, localePath } from "@/i18n/provider";
import { Container } from "@/components/ui/Container";

export type FooterCms = {
  tagline: string;
  instagram: string;
  facebook: string;
};

export function Footer({ cms }: { cms: FooterCms }) {
  const { locale, t } = useI18n();
  const lp = (path: string) => localePath(locale, path);
  const year = new Date().getFullYear();

  const shopLinks = [
    { label: t.footer.links.earrings, href: "/collections/earrings" },
    { label: t.footer.links.necklaces, href: "/collections/necklaces" },
    { label: t.footer.links.rings, href: "/collections/rings" },
    { label: t.footer.links.bracelets, href: "/collections/bracelets" },
    { label: t.footer.links.piercing, href: "/collections/piercing" },
  ];

  const aboutLinks = [
    { label: t.footer.links.ourStory, href: "/about" },
    { label: t.footer.links.journal, href: "/journal" },
    { label: t.footer.links.stores, href: "/#visit" },
    { label: t.footer.links.contact, href: "/contact" },
  ];

  const helpLinks = [
    { label: t.footer.links.shipping, href: "/info#shipping" },
    { label: t.footer.links.warranty, href: "/info#warranty" },
    { label: t.footer.links.care, href: "/info#care" },
    { label: t.footer.links.faq, href: "/info#faq" },
  ];

  return (
    <footer className="bg-ink text-ivory/85">
      <Container className="py-14 md:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link
              href={lp("/")}
              className="font-display text-xl tracking-[0.35em] text-ivory"
            >
              SHIRAZ
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ivory/60">
              {cms.tagline || t.footer.tagline}
            </p>
            <div className="mt-6 flex gap-4">
              <a
                href={cms.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ivory/60 transition-colors hover:text-gold"
                aria-label="Instagram"
              >
                <Share2 className="h-4 w-4" strokeWidth={1.25} />
              </a>
              <a
                href={cms.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ivory/60 transition-colors hover:text-gold"
                aria-label="Facebook"
              >
                <Globe className="h-4 w-4" strokeWidth={1.25} />
              </a>
            </div>
          </div>

          <FooterColumn title={t.footer.shop} links={shopLinks} lp={lp} />
          <FooterColumn title={t.footer.about} links={aboutLinks} lp={lp} />
          <FooterColumn title={t.footer.help} links={helpLinks} lp={lp} />
        </div>

        <div className="mt-12 border-t border-ivory/10 pt-8 text-center text-xs text-ivory/40">
          © {year} SHIRAZ Jewelry. {t.footer.rights}
          <span className="mx-2">·</span>
          <Link href={lp("/privacy")} className="hover:text-ivory/70">
            {t.footer.links.privacy}
          </Link>
          <span className="mx-2">·</span>
          <Link href={lp("/terms")} className="hover:text-ivory/70">
            {t.footer.links.terms}
          </Link>
          <span className="mx-2">·</span>
          <Link href="/admin/login" className="hover:text-ivory/70">
            {locale === "he" ? "כניסת בעלים" : "Store Owner"}
          </Link>
        </div>
      </Container>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
  lp,
}: {
  title: string;
  links: { label: string; href: string }[];
  lp: (path: string) => string;
}) {
  return (
    <div>
      <h3 className="mb-4 text-[0.65rem] uppercase tracking-luxury text-gold">
        {title}
      </h3>
      <ul className="space-y-2.5">
        {links.map(({ label, href }) => (
          <li key={label}>
            <Link
              href={lp(href)}
              className="text-sm text-ivory/60 transition-colors hover:text-ivory"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
