"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, CheckCircle2, Loader2, MailCheck, RefreshCw } from "lucide-react";
import { toast } from "sonner";

import { AuthShell } from "@/components/home/Authshell";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { authClient } from "@/lib/auth-client";

const COOLDOWN_SECONDS = 60;

function VerifyEmailContent() {
  const searchParams = useSearchParams();
  const email = (searchParams.get("email") || "").trim();

  const [sending, setSending] = React.useState(false);
  const [cooldown, setCooldown] = React.useState(0);

  React.useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setInterval(() => {
      setCooldown((prev) => (prev > 1 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cooldown]);

  async function handleResend() {
    if (!email) {
      toast.error("ইমেইল ঠিকানা পাওয়া যায়নি। অনুগ্রহ করে আবার সাইন আপ করুন।", {
        style: {
          backgroundColor: "#1c1917",
          color: "#fecaca",
          border: "1px solid #dc2626",
        },
      });
      return;
    }

    setSending(true);
    try {
      const { error } = await authClient.sendVerificationEmail({
        email,
        callbackURL: "/auth/login",
      });

      if (error) {
        toast.error(error.message || "ভেরিফিকেশন ইমেইল পাঠানো যায়নি।", {
          style: {
            backgroundColor: "#1c1917",
            color: "#fecaca",
            border: "1px solid #dc2626",
          },
        });
        return;
      }

      setCooldown(COOLDOWN_SECONDS);
      toast.success(`নতুন ভেরিফিকেশন লিঙ্ক ${email}-এ পাঠানো হয়েছে।`, {
        style: {
          backgroundColor: "#052e16",
          color: "#dcfce7",
          border: "1px solid #16a34a",
        },
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <AuthShell>
      <Card className="font-noto-sans-bengali">
        <CardHeader className="text-center">
          <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
            <MailCheck className="h-6 w-6" />
          </div>
          <CardTitle className="text-xl">আপনার ইমেইল ভেরিফাই করুন</CardTitle>
          <CardDescription className="leading-relaxed">
            {email ? (
              <>
                <span className="font-medium text-foreground">{email}</span>{" "}
                ঠিকানায় একটি ভেরিফিকেশন লিঙ্ক পাঠানো হয়েছে।
              </>
            ) : (
              "আপনার অ্যাকাউন্ট সক্রিয় করতে ইনবক্স বা স্প্যাম ফোল্ডার চেক করুন।"
            )}
          </CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col gap-4">
          <div className="rounded-lg border bg-muted/40 p-3.5 text-sm text-muted-foreground">
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
              <p className="leading-relaxed">
                মেইলের ভেরিফিকেশন লিঙ্কে ক্লিক করুন। না পেলে{" "}
                <span className="text-foreground font-medium">Spam / Promotions</span>{" "}
                ফোল্ডার দেখে নিন।
              </p>
            </div>
          </div>

          <Button
            type="button"
            onClick={handleResend}
            disabled={sending || cooldown > 0 || !email}
            className="w-full"
          >
            {sending ? (
              <Loader2 className="animate-spin" />
            ) : (
              <RefreshCw />
            )}
            {cooldown > 0
              ? `${cooldown} সেকেন্ড পর আবার পাঠান`
              : "আবার ভেরিফিকেশন ইমেইল পাঠান"}
          </Button>

          <div className="flex items-center justify-between pt-2 text-sm">
            <Link
              href="/auth/signup"
              className="inline-flex items-center gap-1.5 text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              ইমেইল বদলান
            </Link>

            <Link
              href="/auth/login"
              className="font-medium text-foreground underline underline-offset-4"
            >
              লগইন করুন
            </Link>
          </div>
        </CardContent>
      </Card>
    </AuthShell>
  );
}

export default function VerifyEmailPage() {
  return (
    <React.Suspense
      fallback={
        <AuthShell>
          <Card className="font-noto-sans-bengali">
            <CardHeader className="items-center text-center">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
              <CardDescription>লোড হচ্ছে...</CardDescription>
            </CardHeader>
          </Card>
        </AuthShell>
      }
    >
      <VerifyEmailContent />
    </React.Suspense>
  );
}