"use client";

import * as React from "react";
import { Eye, EyeOff, Loader2, UserPlus } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AuthShell } from "@/components/home/Authshell";
import { authClient } from "@/lib/auth-client";

type Errors = Partial<Record<"name" | "email" | "mobile" | "password", string>>;

// Accepts 01XXXXXXXXX, +8801XXXXXXXXX or 8801XXXXXXXXX (operator digit 3-9)
const MOBILE_RE = /^(?:\+?88)?01[3-9]\d{8}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Bangla/English letters, marks, spaces, dots, apostrophes, hyphens
const FULL_NAME_RE = /^[\p{L}\p{M}.' -]{2,60}$/u;

export default function SignupPage() {
  const router = useRouter();

  const [show, setShow] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [errors, setErrors] = React.useState<Errors>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);

    const name = String(d.get("name") || "")
      .trim()
      .replace(/\s+/g, " ");
    const email = String(d.get("email") || "").trim();
    const mobile = String(d.get("mobile") || "").replace(/[\s-]/g, "");
    const password = String(d.get("password") || "");

    const next: Errors = {};
    if (!FULL_NAME_RE.test(name)) {
      next.name = "২–৬০ অক্ষরের বাংলা বা ইংরেজি পূর্ণ নাম দিন।";
    }
    if (!EMAIL_RE.test(email)) {
      next.email = "সঠিক ইমেইল ঠিকানা দিন।";
    }
    if (!MOBILE_RE.test(mobile)) {
      next.mobile = "সঠিক মোবাইল নম্বর দিন, যেমন 01712345678।";
    }
    if (password.length < 8) {
      next.password = "পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে।";
    }

    setErrors(next);
    if (Object.keys(next).length) return;

    setLoading(true);
    try {
      const { error } = await authClient.signUp.email(
        {
          name,
          email,
          password,
          mobile,
          callbackURL: "/",
        },
        {
          onSuccess: () => {
            toast.success(
              `অ্যাকাউন্ট তৈরি হয়েছে! অনুগ্রহ করে ${email} ইমেইলটি ভেরিফাই করুন।`,
              {
                duration: 6000,
                style: {
                  backgroundColor: "#052e16",
                  color: "#dcfce7",
                  border: "1px solid #16a34a",
                },
              },
            );
            router.push(
              `/auth/verify-email?email=${encodeURIComponent(email)}`,
            );
            router.refresh();
          },
          onError: (ctx) => {
            const msg = ctx.error.message || "অ্যাকাউন্ট তৈরি করা যায়নি।";
            toast.error(msg, {
              style: {
                backgroundColor: "#1c1917",
                color: "#fecaca",
                border: "1px solid #dc2626",
              },
            });
          },
        },
      );

      if (error && !error.message) {
        toast.error("অ্যাকাউন্ট তৈরি করা যায়নি, আবার চেষ্টা করুন।");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell>
      <Card className="font-noto-sans-bengali">
        <CardHeader className="text-center">
          <CardTitle className="text-xl">নতুন অ্যাকাউন্ট খুলুন</CardTitle>
          <CardDescription>কয়েক মিনিটেই প্রস্তুতি শুরু করুন</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={onSubmit} className="flex flex-col gap-4" noValidate>
            <Field id="name" label="পরীক্ষার্থীর নাম" error={errors.name}>
              <Input
                id="name"
                name="name"
                autoComplete="name"
                placeholder="রাহিম উদ্দিন / Rahim Uddin"
                aria-invalid={!!errors.name}
              />
            </Field>

            <Field id="email" label="ইমেইল" error={errors.email}>
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                aria-invalid={!!errors.email}
              />
            </Field>

            <Field id="mobile" label="মোবাইল নম্বর" error={errors.mobile}>
              <Input
                id="mobile"
                name="mobile"
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                placeholder="01712345678"
                aria-invalid={!!errors.mobile}
              />
            </Field>

            <Field id="password" label="পাসওয়ার্ড" error={errors.password}>
              <div className="relative">
                <Input
                  id="password"
                  name="password"
                  type={show ? "text" : "password"}
                  autoComplete="new-password"
                  className="pr-10"
                  aria-invalid={!!errors.password}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute right-0 top-0"
                  aria-label={show ? "পাসওয়ার্ড লুকান" : "পাসওয়ার্ড দেখান"}
                  onClick={() => setShow((s) => !s)}
                >
                  {show ? <EyeOff /> : <Eye />}
                </Button>
              </div>
            </Field>

            <Button type="submit" disabled={loading}>
              {loading ? <Loader2 className="animate-spin" /> : <UserPlus />}
              সাইন আপ
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            আগে থেকেই অ্যাকাউন্ট আছে?{" "}
            <Link
              href="/auth/login"
              className="font-medium text-foreground underline underline-offset-4"
            >
              লগইন করুন
            </Link>
          </p>
        </CardContent>
      </Card>
    </AuthShell>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}