import { getRecentContactMessages } from "@/lib/db/contact";

export default async function AdminMessagesPage() {
  const messages = await getRecentContactMessages(100);

  return (
    <div>
      <h1 className="font-serif text-2xl">הודעות צור קשר</h1>
      <p className="mt-1 text-sm text-[#6f6557]">{messages.length} הודעות אחרונות</p>

      <div className="mt-8 space-y-4">
        {messages.length === 0 ? (
          <p className="text-sm text-[#9a9184]">אין הודעות עדיין</p>
        ) : (
          messages.map((msg) => (
            <article key={msg.id} className="rounded border border-black/8 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="font-medium">{msg.name}</p>
                  <p className="text-sm text-[#9a9184]">{msg.email}</p>
                  {msg.phone && <p className="text-sm text-[#9a9184]">{msg.phone}</p>}
                </div>
                <time className="text-xs text-[#9a9184]">
                  {msg.createdAt.toLocaleString("he-IL")}
                </time>
              </div>
              <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-[#4a4338]">
                {msg.message}
              </p>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
