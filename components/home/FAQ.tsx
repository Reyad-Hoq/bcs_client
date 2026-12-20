"use client";

import * as React from "react";
import { ArrowRight, CircleHelp, Mail, Plus, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
<<<<<<< HEAD:components/FAQ.tsx
import Link from "next/link";
=======
>>>>>>> d0e05fb (subjects bangla english internatinal ict mock mental-ability added):components/home/FAQ.tsx

// Edit this list: add, remove or reorder questions.
const faqs = [
  {
    q: "আমি সম্পূর্ণ নতুন চাকরিপ্রার্থী, কীভাবে শুরু করব?",
    a: "প্রথমে সাইন আপ করে নিজের লক্ষ্য (বিসিএস, ব্যাংক, প্রাইমারি ইত্যাদি) বেছে নিন। শুরুতে একটি ডেমো বা বিষয়ভিত্তিক পরীক্ষা দিয়ে দেখুন কোন বিষয়ে আপনি কোথায় আছেন। এরপর সপ্তাহে অন্তত দুটি মক টেস্ট দিন এবং প্রতিবার ভুল প্রশ্নগুলোর ব্যাখ্যা পড়ুন। নিয়মিত ৫–৭টি পরীক্ষা দিলেই নিজের উন্নতি বুঝতে পারবেন।",
  },
  {
    q: "পরীক্ষা দিতে কি সাইন আপ করতে হবে?",
    a: "হ্যাঁ, মক পরীক্ষা দিতে আগে ইউজারনেম, ইমেইল ও মোবাইল নম্বর দিয়ে সাইন আপ করতে হবে। সাইন আপ সম্পূর্ণ বিনামূল্যে।",
  },
  {
    q: "মক পরীক্ষা কি ফ্রি?",
    a: "আপাতত সব মক পরীক্ষা সম্পূর্ণ ফ্রি। ভবিষ্যতে কোনো ফিচারের জন্য ফি নির্ধারণ করা হলে আগেই সাইটে জানিয়ে দেওয়া হবে।",
  },
  {
    q: "নেগেটিভ মার্কিং কীভাবে কাজ করে?",
    a: "প্রতিটি সঠিক উত্তরের জন্য ১ নম্বর পাবেন, প্রতিটি ভুল উত্তরের জন্য ০.৫ নম্বর কাটা যাবে, আর উত্তর না দিলে কোনো নম্বর কাটা যাবে না। যে প্রশ্নে নিশ্চিত নন, দুটি অপশন বাদ দিতে পারলে তবেই উত্তর দেওয়া ভালো।",
  },
  {
    q: "Rapid Fire মোড কী?",
    a: "এটি দ্রুত অনুশীলনের মোড। প্রতি প্রশ্নে ১৫ সেকেন্ড সময় থাকে, একবার উত্তর দিলে আর বদলানো যায় না, আর পরপর সঠিক উত্তরের ধারা (streak) গোনা হয়। শেষে শুধু স্কোর ও ভুলগুলো দেখানো হয়।",
  },
];

export function Faq() {
  const [open, setOpen] = React.useState<number | null>(0);

  return (
    <section className="border-b">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:py-24 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        {/* Left: heading + contact box */}
        <div className="flex flex-col items-start gap-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFC93C]/25 px-3 py-1 text-xs font-semibold text-[#8A5A00] dark:text-[#FFC93C]">
            <CircleHelp className="size-3.5" />
            সচরাচর জিজ্ঞাসা
          </span>
          <h2 className="text-4xl font-extrabold tracking-tight md:text-5xl">
            FAQ
          </h2>
          <p className="max-w-sm text-muted-foreground">
            যা জানতে চান, এখানে পেয়ে যাবেন। আরও কিছু জানার থাকলে{" "}
            <a
              href="/contact"
              className="font-semibold text-foreground underline underline-offset-4"
            >
              অনুগ্রহ করে যোগাযোগ করুন
            </a>
            ।
          </p>

          <div className="mt-2 flex w-full flex-wrap items-center justify-between gap-3 rounded-2xl border border-dashed bg-card px-5 py-4">
            <span className="text-sm">আরও কোনো জিজ্ঞাসা আছে?</span>
            <Button
<<<<<<< HEAD:components/FAQ.tsx
              nativeButton={false}
              variant="outline"
              className="rounded-full"
              render={<a href="/contact" target="_blank" rel="noopener noreferrer" />}
=======
              variant="outline"
              className="rounded-full"
              render={<a href="/contact" />}
>>>>>>> d0e05fb (subjects bangla english internatinal ict mock mental-ability added):components/home/FAQ.tsx
            >
              <Mail />
              যোগাযোগ করুন
            </Button>
          </div>
        </div>

        {/* Right: accordion */}
        <div className="flex flex-col gap-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                className={cn(
                  "rounded-2xl border bg-card transition-shadow",
                  isOpen && "border-[#FF9A1F]/70 shadow-lg shadow-[#FF9A1F]/10",
                )}
              >
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    {f.q}
                    <span
                      className={cn(
                        "flex size-8 shrink-0 items-center justify-center rounded-lg transition-colors",
                        isOpen
                          ? "bg-gradient-to-br from-[#FF9A1F] to-[#F0372B] text-white"
                          : "bg-muted text-muted-foreground",
                      )}
                    >
                      {isOpen ? (
                        <X className="size-4" />
                      ) : (
                        <Plus className="size-4" />
                      )}
                    </span>
                  </button>
                </h3>
                {/* grid-rows trick animates height without measuring */}
                <div
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  className={cn(
                    "grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}

          <div className="mt-3 flex justify-center">
            <Button
<<<<<<< HEAD:components/FAQ.tsx
              nativeButton={false}
=======
>>>>>>> d0e05fb (subjects bangla english internatinal ict mock mental-ability added):components/home/FAQ.tsx
              variant="outline"
              className="h-11 rounded-full px-6"
              render={<a href="/faq" />}
            >
              সব প্রশ্নোত্তর দেখুন
              <ArrowRight />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
