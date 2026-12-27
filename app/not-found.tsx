// Next.js App Router: app/not-found.tsx (shown for unknown URLs and when notFound() is called)

import { Home, Search, Timer } from "lucide-react";

import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative isolate flex min-h-svh flex-col items-center justify-center gap-6 overflow-hidden bg-background p-4 text-center font-hind-siliguri">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(50%_45%_at_30%_20%,rgba(31,111,235,0.16),transparent),radial-gradient(45%_40%_at_75%_80%,rgba(255,154,31,0.14),transparent)]"
      />

      {/* 4 ০ 4, where the zero is the three overlapping brand circles */}
      <div
        className="flex items-center gap-2 text-7xl font-extrabold leading-none tracking-tight md:text-8xl"
        aria-label="404"
      >
        <span aria-hidden="true">4</span>
        <svg
          viewBox="40 24 160 152"
          className="h-[0.95em] w-auto"
          aria-hidden="true"
        >
          <defs>
            <clipPath id="nf-top">
              <circle cx="120" cy="74" r="50" />
            </clipPath>
            <clipPath id="nf-left">
              <circle cx="90" cy="126" r="50" />
            </clipPath>
          </defs>
          <circle cx="120" cy="74" r="50" fill="#1F6FEB" fillOpacity="0.9" />
          <circle cx="90" cy="126" r="50" fill="#2BB673" fillOpacity="0.9" />
          <circle cx="150" cy="126" r="50" fill="#E8383D" fillOpacity="0.9" />
          <g clipPath="url(#nf-top)">
            <g clipPath="url(#nf-left)">
              <circle cx="150" cy="126" r="50" fill="#FFC93C" />
            </g>
          </g>
        </svg>
        <span aria-hidden="true">4</span>
      </div>

      <div className="flex max-w-md flex-col gap-2">
        <h1 className="text-balance text-2xl font-extrabold tracking-tight md:text-3xl">
          <span className="bg-linear-to-r from-[#FFC93C] via-[#FF9A1F] to-[#E8383D] bg-clip-text text-transparent">
            পেজটি খুঁজে পাওয়া যায়নি
          </span>
        </h1>
        <p className="text-muted-foreground">
          আপনি যে ঠিকানাটি খুঁজছেন সেটি সরানো হয়েছে, মুছে গেছে, অথবা লিংকটি
          ভুল। ঠিকানাটি আরেকবার দেখে নিন।
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Link href="/">
          <Button
            size="lg"
            className="h-12 rounded-full bg-gradient-to-r from-[#1F6FEB] to-[#2BB673] px-6 text-white hover:opacity-90"
          >
            <Home />
            হোমে ফিরুন
          </Button>
        </Link>
        <Button
          size="lg"
          variant="outline"
          className="h-12 rounded-full px-6"
          render={<a href="/mock" />}
        >
          <Timer />
          মক টেস্ট দিন
        </Button>
        <Button
          size="lg"
          variant="outline"
          className="h-12 rounded-full px-6"
          render={<a href="/subjects" />}
        >
          <Search />
          বিষয় দেখুন
        </Button>
      </div>
    </main>
  );
}
