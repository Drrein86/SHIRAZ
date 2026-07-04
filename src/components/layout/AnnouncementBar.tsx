"use client";

import { useI18n } from "@/i18n/provider";

export function AnnouncementBar({ text }: { text?: string }) {
  const { t } = useI18n();

  return (
    <div className="bg-charcoal py-2.5 text-center text-[0.65rem] uppercase tracking-luxury text-ivory/90">
      {text || t.announcement}
    </div>
  );
}
