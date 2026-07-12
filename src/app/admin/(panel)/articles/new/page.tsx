import { ArticleForm } from "@/components/admin/ArticleForm";

export default function NewArticlePage() {
  return (
    <div>
      <h1 className="font-serif text-2xl">מאמר חדש</h1>
      <div className="mt-8">
        <ArticleForm />
      </div>
    </div>
  );
}
