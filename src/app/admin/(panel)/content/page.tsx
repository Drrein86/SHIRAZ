import { getAllSiteContent } from "@/lib/db/content";
import { saveContent } from "./actions";

export default async function AdminContentPage() {
  const items = await getAllSiteContent();
  const groups = [...new Set(items.map((i) => i.group))];

  return (
    <div>
      <h1 className="font-serif text-2xl">עריכת תוכן האתר</h1>
      <p className="mt-1 text-sm text-[#6f6557]">
        ערכו טקסטים בדף הבית — השינויים מופיעים מיד באתר
      </p>

      {groups.map((group) => (
        <section key={group} className="mt-8">
          <h2 className="mb-4 text-xs uppercase tracking-wider text-[#b4915c]">{group}</h2>
          <div className="space-y-4">
            {items
              .filter((i) => i.group === group)
              .map((item) => (
                <form
                  key={item.key}
                  action={saveContent}
                  className="rounded border border-black/8 bg-white p-5 shadow-sm"
                >
                  <input type="hidden" name="key" value={item.key} />
                  <p className="mb-3 text-sm font-medium">{item.labelHe}</p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <label>
                      <span className="text-xs text-[#9a9184]">עברית</span>
                      <input
                        name="valueHe"
                        defaultValue={item.valueHe}
                        className="mt-1 w-full border border-black/10 px-3 py-2 text-sm outline-none focus:border-[#b4915c]"
                      />
                    </label>
                    <label>
                      <span className="text-xs text-[#9a9184]">English</span>
                      <input
                        name="valueEn"
                        defaultValue={item.valueEn}
                        className="mt-1 w-full border border-black/10 px-3 py-2 text-sm outline-none focus:border-[#b4915c]"
                      />
                    </label>
                  </div>
                  <button
                    type="submit"
                    className="mt-3 bg-[#14110d] px-5 py-2 text-xs uppercase tracking-wider text-white hover:opacity-90"
                  >
                    שמירה
                  </button>
                </form>
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}
