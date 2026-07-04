import { getAdminCategories } from "@/lib/db/admin-products";
import { saveCategory } from "./actions";

export default async function AdminCategoriesPage() {
  const categories = await getAdminCategories().catch(() => []);

  return (
    <div>
      <h1 className="font-serif text-2xl">קטגוריות</h1>
      <p className="mt-1 text-sm text-[#6f6557]">{categories.length} קטגוריות</p>

      <div className="mt-6 space-y-4">
        {categories.map((cat) => (
          <form
            key={cat.id}
            action={saveCategory}
            className="grid gap-3 rounded border border-black/8 bg-white p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-5"
          >
            <input type="hidden" name="id" value={cat.id} />
            <Field label="שם (עברית)" name="nameHe" defaultValue={cat.nameHe} />
            <Field label="Name (EN)" name="nameEn" defaultValue={cat.nameEn} />
            <Field label="תמונה (URL / Cloudinary)" name="image" defaultValue={cat.image} />
            <Field label="סדר" name="sortOrder" type="number" defaultValue={cat.sortOrder} />
            <div className="flex items-end">
              <button
                type="submit"
                className="w-full bg-[#14110d] py-2 text-xs uppercase tracking-wider text-white hover:opacity-90"
              >
                שמירה
              </button>
            </div>
          </form>
        ))}
      </div>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  defaultValue,
}: {
  label: string;
  name: string;
  type?: string;
  defaultValue?: string | number;
}) {
  return (
    <label>
      <span className="text-xs uppercase tracking-wider text-[#9a9184]">{label}</span>
      <input
        name={name}
        type={type}
        defaultValue={defaultValue}
        className="mt-1 w-full border border-black/10 px-3 py-2 text-sm outline-none focus:border-[#b4915c]"
      />
    </label>
  );
}
