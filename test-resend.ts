// test-resend.ts
import "dotenv/config";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

async function main() {
  const { data, error } = await resend.emails.send({
    from: "অন্বেষা <noreply@onnwesha.com>",
    to: "mamiahoq@gmail.com",
    subject: "অন্বেষা Resend Test",
    text: "Resend API key কাজ করছে!",
  });

  console.log({ data, error });
}

main();
