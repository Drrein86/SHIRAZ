import { getNewsletterSubscribers } from "@/lib/db/newsletter";

export default async function AdminNewsletterPage() {
  const subscribers = await getNewsletterSubscribers();

  return (
    <div>
      <h1 className="font-serif text-2xl">מנויי Newsletter</h1>
      <p className="mt-1 text-sm text-[#6f6557]">{subscribers.length} מנויים</p>

      <div className="mt-8 overflow-x-auto rounded border border-black/8 bg-white">
        <table className="w-full min-w-[480px] text-sm">
          <thead className="border-b border-black/8 bg-[#faf8f5] text-xs uppercase tracking-wider text-[#9a9184]">
            <tr>
              <th className="px-4 py-3 text-start">Email</th>
              <th className="px-4 py-3 text-start">תאריך הצטרפות</th>
            </tr>
          </thead>
          <tbody>
            {subscribers.map((sub) => (
              <tr key={sub.id} className="border-b border-black/5">
                <td className="px-4 py-3">{sub.email}</td>
                <td className="px-4 py-3 text-[#9a9184]">
                  {sub.createdAt.toLocaleString("he-IL")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
