import { Resend } from "resend";

export async function sendNotificationEmail(params: {
  subject: string;
  text: string;
  replyTo?: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL ?? "Chesterfield Homes <onboarding@resend.dev>";

  if (!apiKey || !to) {
    throw new Error(
      "Email is not configured: set RESEND_API_KEY and CONTACT_TO_EMAIL in .env.local"
    );
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to,
    replyTo: params.replyTo,
    subject: params.subject,
    text: params.text,
  });

  if (error) {
    throw new Error(error.message);
  }
}
