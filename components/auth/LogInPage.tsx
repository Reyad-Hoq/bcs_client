"use client";

import * as React from "react";
import { Eye, EyeOff, Loader2, LogIn } from "lucide-react";
import Link from "next/link";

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
import { toast } from "sonner";
import { useSession } from "@/lib/session/session";
import { useRouter } from "next/navigation";

const LogInpage = () => {
  const user = useSession();
  const router = useRouter();

  const [show, setShow] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const id = String(data.get("id") || "").trim();
    const password = String(data.get("password") || "");

    if (!id || !password) {
      setError("ইউজারনেম/ইমেইল/মোবাইল নম্বর এবং পাসওয়ার্ড দিন।");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const { data, error } = await authClient.signIn.email({
        email: id,
        password: password,
        rememberMe: true,
        callbackURL: "/profile",
      });
      if (data) {
        toast.success("আপনার লগইন সফল হয়েছে।");
      }
      if (error) {
        if (error.status === 401) {
          setError(
            `ইমেইল বা পাসওয়ার্ড সঠিক নয়। আপনার অ্যাকাউন্ট না থাকলে সাইন আপ করুন।`,
          );
        } else {
          setError(error?.message || "লগইন করা যায়নি, আবার চেষ্টা করুন।");
        }
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell>
      <Card className="font-noto-sans-bengali">
        <CardHeader className="text-center">
          <CardTitle className="text-xl">লগইন করুন</CardTitle>
          <CardDescription>
            আপনার অ্যাকাউন্টে ঢুকে প্রস্তুতি চালিয়ে যান
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={onSubmit} className="flex flex-col gap-4" noValidate>
            <div className="flex flex-col gap-2">
              <Label htmlFor="id">আপনার ই-মেইল</Label>
              <Input
                id="id"
                name="id"
                autoComplete="email"
                placeholder="you@example.com"
              />
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">পাসওয়ার্ড</Label>
                <a
                  href="/forgot-password"
                  className="text-sm text-muted-foreground hover:text-foreground"
                >
                  পাসওয়ার্ড ভুলে গেছেন?
                </a>
              </div>
              <div className="relative">
                <Input
                  id="password"
                  name="password"
                  type={show ? "text" : "password"}
                  autoComplete="current-password"
                  className="pr-10"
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
            </div>

            {error && (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}

            <Button type="submit" disabled={loading}>
              {loading ? <Loader2 className="animate-spin" /> : <LogIn />}
              লগইন
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            অ্যাকাউন্ট নেই?{" "}
            <Link
              href="/auth/signup"
              className="font-medium text-foreground underline underline-offset-4"
            >
              সাইন আপ করুন
            </Link>
          </p>
        </CardContent>
      </Card>
    </AuthShell>
  );
};
export default LogInpage;
