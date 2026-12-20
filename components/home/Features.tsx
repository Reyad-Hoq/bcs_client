"use client";

import * as React from "react";
import {
  ArrowLeft,
  ArrowRight,
  Flame,
  Lightbulb,
  NotebookPen,
  Search,
  Target,
  Timer,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

type Feature = {
  title: string;
  desc: string;
  icon: LucideIcon;
  color: string; // brand colour for icon tile and corner glow
  popular?: boolean;
};

// Edit this list: add, remove or reorder features. `popular` shows the "জনপ্রিয়" badge.
const features: Feature[] = [
  {
    title: "মক টেস্ট",
    desc: "টাইমার ও নেগেটিভ মার্কিংসহ পুরো পরীক্ষার মতো অভিজ্ঞতা। শেষে বিষয়ভিত্তিক স্কোর আর ভুলের তালিকা পাবেন।",
    icon: Timer,
    color: "#1F6FEB",
    popular: true,
  },
  {
    title: "Rapid Fire",
    desc: "প্রতি প্রশ্নে ১৫ সেকেন্ড। দ্রুত সিদ্ধান্ত নেওয়ার অভ্যাস গড়ুন আর সঠিক উত্তরের ধারা (streak) ধরে রাখুন।",
    icon: Zap,
    color: "#FF9A1F",
    popular: true,
  },
  {
    title: "স্মার্ট সার্চ",
    desc: "যেকোনো শব্দ বা টপিক লিখে সংশ্লিষ্ট MCQ খুঁজে নিন। বানান একটু ভুল হলেও সঠিক প্রশ্নটি খুঁজে দেবে।",
    icon: Search,
    color: "#6C5CE7",
  },
  {
    title: "টপিক গুরু",
    desc: "সিলেবাসকে ছোট ছোট টপিকে ভাগ করা। একটি টপিক পড়ে সেটি থেকেই কুইজ দিয়ে প্রস্তুতি যাচাই করুন।",
    icon: Target,
    color: "#F25C05",
  },
  {
    title: "ব্যাখ্যাসহ উত্তর",
    desc: "প্রতিটি প্রশ্নের সঠিক উত্তরের সঙ্গে সংক্ষিপ্ত ব্যাখ্যা, যাতে শুধু মুখস্থ নয়, বুঝে শেখা যায়।",
    icon: Lightbulb,
    color: "#2BB673",
  },
  {
    title: "ভুলের খাতা",
    desc: "যে প্রশ্নগুলোতে ভুল করেছেন সেগুলো আলাদা করে জমে থাকে। আবার সেগুলো থেকেই পরীক্ষা দিয়ে দুর্বলতা কাটান।",
    icon: NotebookPen,
    color: "#E8383D",
  },
];

export function Features() {
  const scroller = React.useRef<HTMLDivElement>(null);

  function scrollBy(dir: 1 | -1) {
    const el = scroller.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  }

  return (
    <section className="border-b bg-muted/30 font-hind-siliguri">
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="flex flex-col items-center gap-3 text-center">
          <h2 className="text-balance text-3xl font-extrabold leading-tight tracking-tight md:text-5xl md:leading-[1.2]">
            অন্বেষার যত{" "}
            <span className="bg-gradient-to-r from-[#FFC93C] via-[#FF9A1F] to-[#F25C05] bg-clip-text text-transparent">
              ফিচার
            </span>
          </h2>
          <p className="text-muted-foreground">
            প্রস্তুতি হোক স্মার্ট সব ফিচারের সাথে।
          </p>
        </div>

        <div className="mt-12">
          <div
            ref={scroller}
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-1 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {features.map((f) => (
              <article
                key={f.title}
                className="relative flex w-[85%] shrink-0 snap-start flex-col gap-3 overflow-hidden rounded-3xl border bg-card p-6 shadow-sm sm:w-[22rem]"
              >
                {/* Corner glow in the card's own colour */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 size-44 rounded-full opacity-25 blur-2xl"
                  style={{ backgroundColor: f.color }}
                />

                {f.popular && (
                  <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full border border-[#FF9A1F]/40 bg-[#FF9A1F]/15 px-2.5 py-1 text-xs font-semibold text-[#C46A00] dark:text-[#FFB04D]">
                    <Flame className="size-3.5" />
                    জনপ্রিয়
                  </span>
                )}

                <span
                  className="relative flex size-14 items-center justify-center rounded-2xl border"
                  style={{
                    backgroundColor: `${f.color}1f`,
                    borderColor: `${f.color}55`,
                    color: f.color,
                  }}
                >
                  <f.icon className="size-6" />
                </span>

                <h3 className="relative text-lg font-bold">{f.title}</h3>
                <p className="relative text-sm leading-relaxed text-muted-foreground">
                  {f.desc}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-4 flex justify-center gap-2">
            <Button
              variant="outline"
              size="icon"
              className="rounded-full"
              aria-label="আগের ফিচার"
              onClick={() => scrollBy(-1)}
            >
              <ArrowLeft />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="rounded-full"
              aria-label="পরের ফিচার"
              onClick={() => scrollBy(1)}
            >
              <ArrowRight />
            </Button>
          </div>
        </div>

        <div className="mt-10 flex justify-center">
          <Button
            nativeButton={false}
            size="lg"
            className="h-12 rounded-full bg-linear-to-r from-[#1F6FEB] to-[#4F46E5] px-6 text-white shadow-lg shadow-[#1F6FEB]/30 hover:opacity-90"
            render={<a href="/features" />}
          >
            সব ফিচার দেখুন
            <ArrowRight />
          </Button>
        </div>
      </div>
    </section>
  );
}
