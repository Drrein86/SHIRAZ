import { notFound } from "next/navigation";
import { getAdminArticle } from "@/lib/db/admin-articles";
import { ArticleForm } from "@/components/admin/ArticleForm";

export default async function EditArticlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const article = await getAdminArticle(id);
  if (!article) notFound();

  return (
    <div>
      <h1 className="font-serif text-2xl">עריכת מאמר</h1>
      <div className="mt-8">
        <ArticleForm
          initial={{
            id: article.id,
            slug: article.slug,
            titleHe: article.titleHe,
            titleEn: article.titleEn,
            excerptHe: article.excerptHe,
            excerptEn: article.excerptEn,
            contentHe: article.contentHe ?? "",
            contentEn: article.contentEn ?? "",
            categoryHe: article.categoryHe,
            categoryEn: article.categoryEn,
            image: article.image,
            readingMinutes: article.readingMinutes,
          }}
        />
      </div>
    </div>
  );
}
