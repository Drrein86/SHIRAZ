import {
  getAllSiteContent,
  CMS_GROUP_ORDER,
  CMS_GROUP_LABELS,
  getContentFieldType,
  getContentFieldHint,
} from "@/lib/db/content";
import { ContentFieldForm } from "@/components/admin/ContentFieldForm";

export default async function AdminContentPage() {
  const items = await getAllSiteContent();
  const groups = CMS_GROUP_ORDER.filter((g) => items.some((i) => i.group === g));
  const extraGroups = [...new Set(items.map((i) => i.group))].filter(
    (g) => !CMS_GROUP_ORDER.includes(g as (typeof CMS_GROUP_ORDER)[number]),
  );

  return (
    <div>
      <h1 className="font-serif text-2xl">עריכת תוכן האתר</h1>
      <p className="mt-1 text-sm text-[#6f6557]">
        ערכו את כל פרטי החנות, הטקסטים והתמונות — השינויים מופיעים מיד באתר
      </p>

      {[...groups, ...extraGroups].map((group) => (
        <section key={group} className="mt-8">
          <h2 className="mb-4 font-serif text-lg text-[#14110d]">
            {CMS_GROUP_LABELS[group] ?? group}
          </h2>
          <div className="space-y-4">
            {items
              .filter((i) => i.group === group)
              .map((item) => {
                const fieldType = getContentFieldType(item.key);
                const hint = getContentFieldHint(item.key, fieldType);
                return (
                  <ContentFieldForm
                    key={item.key}
                    item={item}
                    fieldType={fieldType}
                    hint={hint}
                  />
                );
              })}
          </div>
        </section>
      ))}
    </div>
  );
}
