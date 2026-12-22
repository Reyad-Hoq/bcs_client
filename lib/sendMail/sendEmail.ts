import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendEmail({
  to,
  subject,
  text,
  html,
}: {
  to: string;
  subject: string;
  text: string;
  html?: string;
}) {
  return resend.emails.send({
    from: "অন্বেষা <noreply@onnwesha.com>",
    to,
    subject,
    text,
    html,
  });
}
