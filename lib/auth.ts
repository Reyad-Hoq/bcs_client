import { betterAuth } from "better-auth";
import { Pool } from "pg";
import { sendEmail } from "./sendMail/sendEmail";

export const auth = betterAuth({
  database: new Pool({
    connectionString: process.env.DATABASE_URL,
  }),
  emailAndPassword: {
    enabled: true,
  },
  trustedOrigins: [
    "https://www.onnwesha.com",
    "https://onnwesha.com",
    "http://localhost:3000", // লোকাল ডেভেলপমেন্টের জন্য
  ],
  emailVerification: {
    sendVerificationEmail: async ({ user, url, token }, request) => {
      const { error } = await sendEmail({
        to: user.email,
        subject: "Verify your email address - অন্বেষা",
        text: `Click the link to verify your email: ${url}`,
        html: `<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Verify your email address - অন্বেষা</title>
</head>
<body style="margin: 0; padding: 0; background-color: #f4f4f5; font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #18181b;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #f4f4f5; padding: 40px 16px;">
    <tr>
      <td align="center">
        <!-- Main Card -->
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width: 520px; background-color: #ffffff; border-radius: 12px; border: 1px solid #e4e4e7; overflow: hidden; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.04);">
          
          <!-- Header -->
          <tr>
            <td align="center" style="padding: 32px 32px 20px 32px; background-color: #09090b;">
              <h1 style="margin: 0; font-size: 26px; font-weight: 700; color: #ffffff; letter-spacing: 0.5px;">
                অন্বেষা
              </h1>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding: 32px 32px 24px 32px;">
              <h2 style="margin: 0 0 12px 0; font-size: 20px; font-weight: 600; color: #09090b;">
                আপনার ইমেইল অ্যাড্রেস ভেরিফাই করুন
              </h2>
              <p style="margin: 0 0 24px 0; font-size: 15px; line-height: 1.6; color: #52525b;">
                অন্বেষাতে অ্যাকাউন্ট তৈরি করার জন্য ধন্যবাদ! আপনার অ্যাকাউন্টটি সক্রিয় করতে এবং BCS মক টেস্ট শুরু করতে নিচের বাটনে ক্লিক করে ইমেইলটি ভেরিফাই করুন।
              </p>

              <!-- CTA Button -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                <tr>
                  <td align="center" style="padding: 8px 0 24px 0;">
                    <a href="${url}" target="_blank" style="display: inline-block; padding: 14px 28px; background-color: #18181b; color: #ffffff; font-size: 15px; font-weight: 600; text-decoration: none; border-radius: 8px;">
                      ইমেইল ভেরিফাই করুন
                    </a>
                  </td>
                </tr>
              </table>

              <p style="margin: 0 0 8px 0; font-size: 13px; line-height: 1.5; color: #71717a;">
                বাটনটি কাজ না করলে নিচের লিংকটি কপি করে আপনার ব্রাউজারে পেস্ট করুন:
              </p>
              <p style="margin: 0 0 20px 0; font-size: 12px; line-height: 1.5; word-break: break-all;">
                <a href="${url}" target="_blank" style="color: #2563eb; text-decoration: underline;">${url}</a>
              </p>

              <hr style="border: none; border-top: 1px solid #e4e4e7; margin: 20px 0;" />

              <p style="margin: 0; font-size: 12px; line-height: 1.5; color: #a1a1aa;">
                আপনি যদি এই অ্যাকাউন্টটি তৈরি না করে থাকেন, তবে এই ইমেইলটি উপেক্ষা করতে পারেন।
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td align="center" style="padding: 16px 32px; background-color: #fafafa; border-top: 1px solid #f4f4f5;">
              <p style="margin: 0; font-size: 12px; color: #a1a1aa;">
                &copy; 2026 অন্বেষা (onnwesha.com) • সর্বস্বত্ব সংরক্ষিত
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`,
      });
    },
    sendOnSignUp: true,
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },
  user: {
    additionalFields: {
      mobile: {
        type: "string",
        required: false,
        input: true,
      },
      role: {
        type: ["user", "admin"],
        required: false,
        defaultValue: "user",
        input: false,
      },
    },
  },
});
