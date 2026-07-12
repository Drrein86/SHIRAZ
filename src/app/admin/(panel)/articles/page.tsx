import Link from "next/link";
import { getAdminArticles } from "@/lib/db/admin-articles";
import { removeArticle } from "./actions";
import { DeleteArticleButton } from "@/components/admin/ArticleForm";

export default async function AdminArticlesPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  const { saved } = await searchParams;
  const articles = await getAdminArticles();

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl">מאמרים (Journal)</h1>
          <p className="mt-1 text-sm text-[#6f6557]">{articles.length} מאמרים</p>
        </div>
        <Link
          href="/admin/articles/new"
          className="bg-[#14110d] px-4 py-2 text-xs uppercase tracking-wider text-white hover:opacity-90"
        >
          מאמר חדש
        </Link>
      </div>

      {saved && (
        <p className="mt-4 border border-green-200 bg-green-50 px-4 py-2 text-sm text-green-800">
          נשמר בהצלחה
        </p>
      )}

      <div className="mt-8 overflow-x-auto rounded border border-black/8 bg-white">
        <table className="w-full min-w-[640px] text-sm">
          <thead className="border-b border-black/8 bg-[#faf8f5] text-xs uppercase tracking-wider text-[#9a9184]">
            <tr>
              <th className="px-4 py-3 text-start">כותרת</th>
              <th className="px-4 py-3 text-start">Slug</th>
              <th className="px-4 py-3 text-start">קטגוריה</th>
              <th className="px-4 py-3 text-start">פעולות</th>
            </tr>
          </thead>
          <tbody>
            {articles.map((article) => (
              <tr key={article.id} className="border-b border-black/5">
                <td className="px-4 py-3">{article.titleHe}</td>
                <td className="px-4 py-3 text-[#9a9184]">{article.slug}</td>
                <td className="px-4 py-3">{article.categoryHe}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <Link href={`/admin/articles/${article.id}/edit`} className="text-[#b4915c] hover:underline">
                      עריכה
                    </Link>
                    <DeleteArticleButton id={article.id} deleteAction={removeArticle} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
