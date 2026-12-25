"use client";

import * as React from "react";
import { ArrowRight, Check, Mail, Phone } from "lucide-react";
import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTelegram,
  FaYoutube,
} from "react-icons/fa6";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LogoMark } from "@/components/home/Authshell";
import { Suspense } from "react";
import { DateDisplay } from "@/components/home/DateDisplay";

const columns = [
  {
    title: "প্ল্যাটফর্ম",
    links: [
      { label: "ফিচারসমূহ", href: "/features" },
      { label: "মক টেস্ট", href: "/mock" },
      { label: "Rapid Fire", href: "/rapid-fire" },
      { label: "বিষয়ভিত্তিক পরীক্ষা", href: "/subjects" },
      { label: "ফলাফল", href: "/results" },
    ],
  },
  {
    title: "রিসোর্স",
    links: [
      { label: "ব্লগ", href: "/blog" },
      { label: "পরীক্ষার রুটিন", href: "/routine" },
      { label: "জব সার্কুলার", href: "/circular" },
      { label: "বিগত বছরের প্রশ্ন", href: "/previous-questions" },
    ],
  },
  {
    title: "কোম্পানি",
    links: [
      { label: "আমাদের সম্পর্কে", href: "/about" },
      { label: "যোগাযোগ", href: "/contact" },
    ],
  },
  {
    title: "সাপোর্ট",
    links: [
      { label: "প্রশ্ন করুন", href: "/ask" },
      { label: "প্রশ্নোত্তর", href: "/faq" },
      { label: "প্রাইভেসি পলিসি", href: "/privacy" },
      { label: "শর্তাবলী", href: "/terms" },
    ],
  },
];

// Replace these with your real profiles. Remove any you don't use.
const socials = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/onnwesha.bcs",
    icon: FaFacebookF,
  },
  { label: "YouTube", href: "#", icon: FaYoutube },
  { label: "Instagram", href: "#", icon: FaInstagram },
  { label: "LinkedIn", href: "#", icon: FaLinkedinIn },
  { label: "Telegram", href: "#", icon: FaTelegram },
];

export function Footer() {
  const [email, setEmail] = React.useState("");
  const [state, setState] = React.useState<"idle" | "error" | "done">("idle");

  function subscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setState("error");
      return;
    }
    // TODO: send `email` to your newsletter API here
    setState("done");
    setEmail("");
  }

  return (
    <footer className="border-t bg-muted/30 font-noto-sans-bengali">
      <div className="mx-auto max-w-6xl px-4 py-14">
        {/* Top: brand + link columns */}
        <div className="grid gap-10 lg:grid-cols-[1.2fr_2fr]">
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex w-fit items-center gap-1.5">
              <LogoMark className="h-10 w-auto shrink-0" />
              <span className="flex flex-col leading-tight">
                <span className="text-xl font-bold tracking-tight">
                  অন্বেষা
                </span>
                <span className="text-[11px] text-muted-foreground">
                  যাচাই কর, প্রস্তুতি নাও
                </span>
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              বিসিএস, ব্যাংক, প্রাইমারি, এনটিআরসিএ-সহ সব চাকরির পরীক্ষার
              প্রস্তুতির জন্য মক টেস্ট, বিষয়ভিত্তিক MCQ ও ব্যাখ্যাসহ উত্তর এক
              জায়গায়।
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-8 sm:grid-cols-4"
          >
            {columns.map((col) => (
              <div key={col.title} className="flex flex-col gap-3">
                <h3 className="text-sm font-bold">{col.title}</h3>
                <ul className="flex flex-col gap-2">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="text-sm text-muted-foreground transition hover:text-foreground"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Newsletter */}
        <div className="mt-12 flex flex-col gap-5 rounded-3xl border bg-card p-6 md:flex-row md:items-center md:justify-between md:p-8">
          <div className="flex flex-col gap-1">
            <h3 className="flex items-center gap-2 text-lg font-bold">
              <Mail className="size-5 text-[#E8383D]" />
              নিউজলেটার সাবস্ক্রাইব করুন
            </h3>
            <p className="text-sm text-muted-foreground">
              সর্বশেষ চাকরির খবর ও প্রস্তুতির গাইড সরাসরি আপনার ইনবক্সে।
            </p>
          </div>

          <form
            onSubmit={subscribe}
            noValidate
            className="flex w-full max-w-md flex-col gap-2"
          >
            <div className="flex gap-2">
              <Input
                type="email"
                name="newsletter-email"
                autoComplete="email"
                placeholder="আপনার ইমেইল"
                aria-label="আপনার ইমেইল"
                aria-invalid={state === "error"}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (state !== "idle") setState("idle");
                }}
                className="h-11 rounded-full px-4"
              />
              <Button
                type="submit"
                className="h-11 shrink-0 rounded-full bg-linear-to-r from-[#FFC93C] to-[#E8383D] px-5 text-white hover:opacity-90"
              >
                সাবস্ক্রাইব
                <ArrowRight />
              </Button>
            </div>
            {state === "error" && (
              <p role="alert" className="px-2 text-sm text-destructive">
                সঠিক ইমেইল ঠিকানা দিন।
              </p>
            )}
            {state === "done" && (
              <p
                role="status"
                className="flex items-center gap-1 px-2 text-sm text-[#2BB673]"
              >
                <Check className="size-4" /> সাবস্ক্রাইব হয়েছে, ধন্যবাদ।
              </p>
            )}
          </form>
        </div>

        {/* Contact + socials */}
        <div className="mt-10 flex flex-col gap-5 border-t pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-2 text-sm text-muted-foreground sm:flex-row sm:gap-6">
            {/* Replace with your real number and email */}
            <span className="flex items-center gap-2">
              <Phone className="size-4" /> 01XXX-XXXXXX
            </span>
            <span className="flex items-center gap-2">
              <Mail className="size-4" /> support@onnwesha.com
            </span>
          </div>

          <ul className="flex flex-wrap gap-2">
            {socials.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <Button
                  nativeButton={false}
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
        </div>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          ©{" "}
          <Suspense fallback={<span>Loading...</span>}>
            <DateDisplay />
          </Suspense>{" "}
          অন্বেষা। সর্বস্বত্ব সংরক্ষিত।
        </p>
      </div>
    </footer>
  );
}
