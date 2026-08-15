import { NextResponse } from "next/server";
import { newsletterSchema } from "@/lib/schemas";
import { sendNotificationEmail } from "@/lib/email";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = newsletterSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid submission" }, { status: 400 });
  }

  const { email } = parsed.data;

  try {
    await sendNotificationEmail({
      subject: "New newsletter signup",
      text: `New newsletter subscriber: ${email}`,
      replyTo: email,
    });
  } catch (error) {
    console.error("Newsletter form email failed:", error);
    return NextResponse.json({ error: "Failed to subscribe" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
