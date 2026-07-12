import { getSiteUrl } from "@/lib/seo";

type OrderEmailData = {
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  total: number;
  pickupAddress?: string;
  items: { name: string; quantity: number; price: number }[];
};

const PICKUP_DEFAULT_HE = "שדרות רוטשילד 12, תל אביב";
const PICKUP_DEFAULT_EN = "12 Rothschild Blvd, Tel Aviv";

async function sendEmail(to: string, subject: string, text: string): Promise<boolean> {
  if (process.env.RESEND_API_KEY) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.EMAIL_FROM ?? "SHIRAZ <orders@shiraz.co.il>",
          to,
          subject,
          text,
        }),
      });
      return res.ok;
    } catch {
      return false;
    }
  }

  console.log("\n📧 Email");
  console.log(`To: ${to}`);
  console.log(`Subject: ${subject}`);
  console.log(text);
  console.log("─".repeat(40));
  return true;
}

function formatItems(items: OrderEmailData["items"]): string {
  return items.map((i) => `  · ${i.name} × ${i.quantity} — ₪${i.price * i.quantity}`).join("\n");
}

export async function sendOrderConfirmation(data: OrderEmailData): Promise<boolean> {
  const pickup = data.pickupAddress ?? PICKUP_DEFAULT_HE;
  const subject = `SHIRAZ — אישור הזמנה ${data.orderNumber}`;
  const body = `
שלום ${data.customerName},

תודה על ההזמנה מ-SHIRAZ!

מספר הזמנה: ${data.orderNumber}
סה"כ: ₪${data.total}
איסוף: ${pickup}

פריטים:
${formatItems(data.items)}

נשלח אליך הודעה כשההזמנה מוכנה לאיסוף.

באהבה,
SHIRAZ Jewelry
`.trim();

  return sendEmail(data.customerEmail, subject, body);
}

export async function sendAdminOrderNotification(data: OrderEmailData): Promise<boolean> {
  const adminEmail = process.env.ADMIN_EMAIL;
  if (!adminEmail) return false;

  const pickup = data.pickupAddress ?? PICKUP_DEFAULT_HE;
  const subject = `SHIRAZ — הזמנה חדשה ${data.orderNumber}`;
  const body = `
הזמנה חדשה התקבלה!

מספר הזמנה: ${data.orderNumber}
לקוח: ${data.customerName}
Email: ${data.customerEmail}
סה"כ: ₪${data.total}
איסוף מהחנות: ${pickup}

פריטים:
${formatItems(data.items)}

לניהול: ${getSiteUrl()}/admin/orders
`.trim();

  return sendEmail(adminEmail, subject, body);
}

export async function sendOrderEmails(data: OrderEmailData): Promise<void> {
  await Promise.all([sendOrderConfirmation(data), sendAdminOrderNotification(data)]);
}

export async function sendContactNotification(data: {
  name: string;
  email: string;
  phone?: string;
  message: string;
}): Promise<boolean> {
  const adminEmail = process.env.ADMIN_EMAIL;
  if (!adminEmail) return false;

  const subject = `SHIRAZ — פנייה חדשה מ-${data.name}`;
  const body = `
פנייה חדשה מהאתר:

שם: ${data.name}
Email: ${data.email}
${data.phone ? `טלפון: ${data.phone}` : ""}

הודעה:
${data.message}
`.trim();

  return sendEmail(adminEmail, subject, body);
}

export async function sendNewsletterWelcome(email: string): Promise<boolean> {
  const subject = "SHIRAZ — ברוכים הבאים לניוזלטר";
  const body = `
תודה שנרשמת לניוזלטר של SHIRAZ!

נשלח אליך עדכונים על קולקציות חדשות, השקות וטיפים.

באהבה,
SHIRAZ Jewelry
`.trim();

  return sendEmail(email, subject, body);
}

export { PICKUP_DEFAULT_HE, PICKUP_DEFAULT_EN };
