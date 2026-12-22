"use client";

import * as React from "react";
import { Camera, Check, Loader2, Save } from "lucide-react";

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
import { authClient } from "@/lib/auth-client";
import SkeletonLoadingPage from "@/app/(account)/loading";

// SAMPLE values: load the real signed-in user's data here
const initial = {
  fullName: "রাহিম উদ্দিন",
  username: "rahim01",
  email: "rahim@example.com",
  mobile: "01712345678",
  target: "bcs",
};

const targets = [
  { value: "bcs", label: "BCS" },
  { value: "bank", label: "Bank" },
  { value: "primary", label: "Primary" },
  { value: "ntrca", label: "NTRCA" },
  { value: "grade-9-20", label: "Grade 9-20" },
  { value: "bjs", label: "BJS" },
];

const MOBILE_RE = /^(?:\+?88)?01[3-9]\d{8}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const USERNAME_RE = /^[a-zA-Z0-9_]{3,20}$/;

type Errors = Partial<
  Record<"fullName" | "username" | "email" | "mobile" | "newPassword", string>
>;

const selectClass =
  "h-9 w-full rounded-md border border-input bg-background px-3 text-sm shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export default function ProfilePage() {
  const [saving, setSaving] = React.useState(false);
  const [saved, setSaved] = React.useState(false);
  const [errors, setErrors] = React.useState<Errors>({});
  const [name, setName] = React.useState(initial.fullName);
  const { data: session, isPending, error } = authClient.useSession();

  if (isPending) return <SkeletonLoadingPage />;
  if (!session?.user) return null;

  const user = session?.user;

  async function saveProfile(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const fullName = String(d.get("fullName") || "").trim();
    const username = String(d.get("username") || "").trim();
    const email = String(d.get("email") || "").trim();
    const mobile = String(d.get("mobile") || "").replace(/[\s-]/g, "");

    const next: Errors = {};
    if (!fullName) next.fullName = "আপনার নাম লিখুন।";
    if (!USERNAME_RE.test(username))
      next.username = "৩–২০ অক্ষর, শুধু ইংরেজি অক্ষর, সংখ্যা ও _ ব্যবহার করুন।";
    if (!EMAIL_RE.test(email)) next.email = "সঠিক ইমেইল ঠিকানা দিন।";
    if (!MOBILE_RE.test(mobile))
      next.mobile = "সঠিক মোবাইল নম্বর দিন, যেমন 01712345678।";
    setErrors(next);
    setSaved(false);
    if (Object.keys(next).length) return;

    setSaving(true);
    try {
      // TODO: call your update-profile API here
      setName(fullName);
      setSaved(true);
    } finally {
      setSaving(false);
    }
  }

  async function changePassword(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const newPassword = String(d.get("newPassword") || "");
    if (newPassword.length < 8) {
      setErrors((x) => ({
        ...x,
        newPassword: "নতুন পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে।",
      }));
      return;
    }
    setErrors((x) => ({ ...x, newPassword: undefined }));
    // TODO: call your change-password API here
  }

  return (
    <>
      <div className="mx-auto flex max-w-3xl flex-col gap-6">
        <header>
          <h1 className="text-2xl font-extrabold tracking-tight md:text-3xl">
            প্রোফাইল
          </h1>
          <p className="text-muted-foreground">
            আপনার ব্যক্তিগত তথ্য ও নিরাপত্তা সেটিং এখান থেকে বদলান।
          </p>
        </header>

        {/* Identity */}
        <Card>
          <CardContent className="flex items-center gap-4 pt-6">
            <div className="relative">
              <span
                aria-hidden="true"
                className="flex size-20 items-center justify-center rounded-full bg-gradient-to-br from-[#1F6FEB] to-[#2BB673] text-3xl font-bold text-white"
              >
                {user ? user.name.trim().charAt(0) : null}
              </span>
              {/* TODO: wire this to a file upload */}
              <Button
                type="button"
                size="icon"
                variant="outline"
                className="absolute -bottom-1 -right-1 size-8 rounded-full bg-background"
                aria-label="ছবি বদলান"
              >
                <Camera className="size-4" />
              </Button>
            </div>
            <div className="min-w-0">
              <p className="truncate text-lg font-bold">
                {user?.name.toUpperCase()}
              </p>
              <p className="truncate text-sm text-muted-foreground">
                @{user?.name}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Personal info */}
        <Card>
          <CardHeader>
            <CardTitle>ব্যক্তিগত তথ্য</CardTitle>
            <CardDescription>এই তথ্য দিয়ে আপনি লগইন করেন।</CardDescription>
          </CardHeader>
          <CardContent>
            <form
              onSubmit={saveProfile}
              noValidate
              className="grid gap-4 sm:grid-cols-2"
            >
              <Field
                id="fullName"
                label="পুরো নাম"
                error={errors.fullName}
                className="sm:col-span-2"
              >
                <Input
                  id="fullName"
                  name="fullName"
                  defaultValue={user?.name}
                  autoComplete="name"
                  aria-invalid={!!errors.fullName}
                />
              </Field>
              <Field id="username" label="ইউজারনেম" error={errors.username}>
                <Input
                  id="username"
                  name="username"
                  defaultValue={user?.name}
                  autoComplete="username"
                  aria-invalid={!!errors.username}
                />
              </Field>
              <Field id="mobile" label="মোবাইল নম্বর" error={errors.mobile}>
                <Input
                  id="mobile"
                  name="mobile"
                  type="tel"
                  inputMode="numeric"
                  defaultValue={user?.mobile ?? ""}
                  autoComplete="tel"
                  aria-invalid={!!errors.mobile}
                />
              </Field>
              <Field
                id="email"
                label="ইমেইল"
                error={errors.email}
                className="sm:col-span-2"
              >
                <Input
                  id="email"
                  name="email"
                  type="email"
                  defaultValue={user?.email}
                  autoComplete="email"
                  aria-invalid={!!errors.email}
                />
              </Field>
              <Field
                id="target"
                label="লক্ষ্য পরীক্ষা"
                className="sm:col-span-2"
              >
                <select
                  id="target"
                  name="target"
                  defaultValue={initial.target}
                  className={selectClass}
                >
                  {targets.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </Field>

              <div className="flex items-center gap-3 sm:col-span-2">
                <Button type="submit" disabled={saving}>
                  {saving ? <Loader2 className="animate-spin" /> : <Save />}
                  সংরক্ষণ করুন
                </Button>
                {saved && (
                  <span
                    role="status"
                    className="flex items-center gap-1 text-sm text-[#2BB673]"
                  >
                    <Check className="size-4" /> সংরক্ষণ হয়েছে
                  </span>
                )}
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Password */}
        <Card>
          <CardHeader>
            <CardTitle>পাসওয়ার্ড বদলান</CardTitle>
          </CardHeader>
          <CardContent>
            <form
              onSubmit={changePassword}
              noValidate
              className="grid gap-4 sm:grid-cols-2"
            >
              <Field id="currentPassword" label="বর্তমান পাসওয়ার্ড">
                <Input
                  id="currentPassword"
                  name="currentPassword"
                  type="password"
                  autoComplete="current-password"
                />
              </Field>
              <Field
                id="newPassword"
                label="নতুন পাসওয়ার্ড"
                error={errors.newPassword}
              >
                <Input
                  id="newPassword"
                  name="newPassword"
                  type="password"
                  autoComplete="new-password"
                  aria-invalid={!!errors.newPassword}
                />
              </Field>
              <div className="sm:col-span-2">
                <Button type="submit" variant="outline">
                  পাসওয়ার্ড বদলান
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Danger zone */}
        <Card className="border-[#E8383D]/40">
          <CardHeader>
            <CardTitle className="text-[#E8383D]">
              অ্যাকাউন্ট মুছে ফেলুন
            </CardTitle>
            <CardDescription>
              অ্যাকাউন্ট মুছলে আপনার সব ফলাফল ও তথ্য চিরতরে মুছে যাবে।
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* TODO: open a confirm dialog before calling your delete API */}
            <Button
              variant="outline"
              className="border-[#E8383D]/50 text-[#E8383D] hover:bg-[#E8383D]/10"
            >
              অ্যাকাউন্ট মুছুন
            </Button>
          </CardContent>
        </Card>
      </div>
    </>
  );
}

function Field({
  id,
  label,
  error,
  className,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`flex flex-col gap-2 ${className ?? ""}`}>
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
