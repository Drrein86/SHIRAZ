import { NextResponse } from "next/server";
import { z } from "zod";
import { saveContactMessage } from "@/lib/db/contact";
import { sendContactNotification } from "@/lib/email";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  message: z.string().min(5),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = schema.parse(body);

    try {
      await saveContactMessage(data);
    } catch {
      /* DB unavailable — still try email */
    }

    await sendContactNotification(data);

    return NextResponse.json({ success: true });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: "Invalid input" }, { status: 400 });
    }
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
  }
}
