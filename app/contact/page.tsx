"use client";

// app/contact/page.tsx : contact details + message form

import * as React from "react";
import { Check, Clock, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { FaFacebookF, FaTelegram, FaYoutube } from "react-icons/fa6";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { api, ApiError } from "@/lib/api";

/* ---------------------------------------------------------------
   EDIT THESE. They are placeholders, not real contact details.
---------------------------------------------------------------- */
const CONTACT = {
  email: "contact@example.com",
  phone: "01XXX-XXXXXX",
  hours: "রবি–বৃহস্পতি, সকাল ১০টা – সন্ধ্যা ৬টা",
  address: "আপনার ঠিকানা এখানে লিখুন",
  social: [
    { label: "Facebook", href: "#", icon: FaFacebookF },
    { label: "YouTube", href: "#", icon: FaYoutube },
    { label: "Telegram", href: "#", icon: FaTelegram },
  ],
};
/* ------------------------------------------------------------- */

const TOPICS = [
  { value: "general", label: "সাধারণ জিজ্ঞাসা" },
  { value: "wrong-question", label: "প্রশ্ন বা উত্তরে ভুল" },
  { value: "technical", label: "টেকনিক্যাল সমস্যা" },
  { value: "feedback", label: "মতামত বা পরামর্শ" },
  { value: "other", label: "অন্যান্য" },
];

type Fields = Partial<
  Record<"name" | "email" | "mobile" | "topic" | "message", string>
>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MOBILE_RE = /^(?:\+?88)?01[3-9]\d{8}$/;
const selectClass =
  "h-9 w-full rounded-md border border-input bg-background px-3 text-sm shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export default function ContactPage() {
  const [errors, setErrors] = React.useState<Fields>({});
  const [formError, setFormError] = React.useState("");
  const [busy, setBusy] = React.useState(false);
  const [sent, setSent] = React.useState(false);
  const [count, setCount] = React.useState(0);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    const body = {
      name: String(d.get("name") || "").trim(),
      email: String(d.get("email") || "").trim(),
      mobile: String(d.get("mobile") || "").trim(),
      topic: String(d.get("topic") || ""),
      message: String(d.get("message") || "").trim(),
      website: String(d.get("website") || ""), // hidden trap field for bots
    };

    // Same rules as the server, so mistakes show up before the request is sent
    const next: Fields = {};
    if (body.name.length < 2) next.name = "আপনার নাম লিখুন।";
    if (!EMAIL_RE.test(body.email)) next.email = "সঠিক ইমেইল ঠিকানা দিন।";
    if (body.mobile && !MOBILE_RE.test(body.mobile.replace(/[\s-]/g, "")))
      next.mobile = "সঠিক মোবাইল নম্বর দিন, যেমন 01712345678।";
    if (!body.topic) next.topic = "একটি বিষয় বেছে নিন।";
    if (body.message.length < 10)
      next.message = "মেসেজ অন্তত ১০ অক্ষরের লিখুন।";
    setErrors(next);
    setFormError("");
    if (Object.keys(next).length) return;

    setBusy(true);
    try {
      await api("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      form.reset();
      setCount(0);
      setSent(true);
    } catch (err) {
      if (err instanceof ApiError) setFormError(err.message);
      else
        setFormError(
          "মেসেজ পাঠানো যায়নি। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।",
        );
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-10 md:py-14">
      <header className="flex flex-col gap-3">
        <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">
          <span className="bg-gradient-to-r from-[#FFC93C] via-[#FF9A1F] to-[#E8383D] bg-clip-text text-transparent">
            যোগাযোগ
          </span>{" "}
          করুন
        </h1>
        <p className="max-w-xl text-muted-foreground">
          কোনো প্রশ্ন, মতামত বা সমস্যা থাকলে জানান। আমরা যত দ্রুত সম্ভব উত্তর
          দেব।
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
        {/* Contact details */}
        <div className="flex flex-col gap-4">
          <InfoCard icon={Mail} color="#1F6FEB" label="ইমেইল">
            <span className="select-all">{CONTACT.email}</span>
          </InfoCard>
          <InfoCard icon={Phone} color="#2BB673" label="ফোন">
            <span className="select-all">{CONTACT.phone}</span>
          </InfoCard>
          <InfoCard icon={Clock} color="#FF9A1F" label="সাপোর্টের সময়">
            {CONTACT.hours}
          </InfoCard>
          <InfoCard icon={MapPin} color="#E8383D" label="ঠিকানা">
            {CONTACT.address}
          </InfoCard>

          <ul className="flex gap-2" aria-label="সোশ্যাল মিডিয়া">
            {CONTACT.social.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <Button
                  variant="outline"
                  size="icon"
                  className="rounded-full"
                  aria-label={label}
                  render={
                    <a href={href} target="_blank" rel="noopener noreferrer" />
                  }
                >
                  <Icon />
                </Button>
              </li>
            ))}
          </ul>

          <p className="text-sm text-muted-foreground">
            সাধারণ প্রশ্নের উত্তর আগে{" "}
            <a
              href="/faq"
              className="font-medium text-foreground underline underline-offset-4"
            >
              সচরাচর জিজ্ঞাসা
            </a>{" "}
            পেজে দেখে নিতে পারেন।
          </p>
        </div>

        {/* Form */}
        <Card>
          <CardContent className="pt-6">
            {sent ? (
              <div
                role="status"
                className="flex flex-col items-center gap-3 py-8 text-center"
              >
                <span className="flex size-14 items-center justify-center rounded-2xl bg-[#2BB673]/15 text-[#2BB673]">
                  <Check className="size-7" />
                </span>
                <h2 className="text-xl font-bold">মেসেজ পাঠানো হয়েছে</h2>
                <p className="max-w-sm text-sm text-muted-foreground">
                  ধন্যবাদ। আপনার ইমেইলে আমরা উত্তর দেব।
                </p>
                <Button variant="outline" onClick={() => setSent(false)}>
                  আরেকটি মেসেজ পাঠান
                </Button>
              </div>
            ) : (
              <form
                onSubmit={submit}
                noValidate
                className="grid gap-4 sm:grid-cols-2"
              >
                <Field id="name" label="আপনার নাম" error={errors.name}>
                  <Input
                    id="name"
                    name="name"
                    autoComplete="name"
                    aria-invalid={!!errors.name}
                    maxLength={80}
                  />
                </Field>
                <Field id="email" label="ইমেইল" error={errors.email}>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    aria-invalid={!!errors.email}
                    maxLength={120}
                  />
                </Field>
                <Field
                  id="mobile"
                  label="মোবাইল নম্বর (ঐচ্ছিক)"
                  error={errors.mobile}
                >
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
                <Field id="topic" label="বিষয়" error={errors.topic}>
                  <select
                    id="topic"
                    name="topic"
                    defaultValue=""
                    className={selectClass}
                    aria-invalid={!!errors.topic}
                  >
                    <option value="" disabled>
                      বিষয় বেছে নিন
                    </option>
                    {TOPICS.map((t) => (
                      <option key={t.value} value={t.value}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </Field>

                <div className="flex flex-col gap-2 sm:col-span-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="message">আপনার মেসেজ</Label>
                    <span className="text-xs text-muted-foreground tabular-nums">
                      {count.toLocaleString("bn-BD")} / ২০০০
                    </span>
                  </div>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    maxLength={2000}
                    onChange={(e) => setCount(e.target.value.length)}
                    aria-invalid={!!errors.message}
                    aria-describedby={
                      errors.message ? "message-error" : undefined
                    }
                    className="w-full resize-y rounded-md border border-input bg-background px-3 py-2 text-sm shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  />
                  {errors.message && (
                    <p
                      id="message-error"
                      role="alert"
                      className="text-sm text-destructive"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Bot trap: hidden from people and screen readers, bots tend to fill it */}
                <div
                  aria-hidden="true"
                  className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
                >
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                {formError && (
                  <p
                    role="alert"
                    className="text-sm text-destructive sm:col-span-2"
                  >
                    {formError}
                  </p>
                )}
                <div className="sm:col-span-2">
                  <Button
                    type="submit"
                    disabled={busy}
                    className="h-11 rounded-full bg-gradient-to-r from-[#1F6FEB] to-[#2BB673] px-6 text-white hover:opacity-90"
                  >
                    {busy ? <Loader2 className="animate-spin" /> : <Send />}
                    মেসেজ পাঠান
                  </Button>
                </div>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

function InfoCard({
  icon: Icon,
  color,
  label,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border bg-card p-4">
      <span
        className="flex size-11 shrink-0 items-center justify-center rounded-xl"
        style={{ backgroundColor: `${color}1f`, color }}
      >
        <Icon className="size-5" />
      </span>
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="break-words font-medium">{children}</p>
      </div>
    </div>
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
