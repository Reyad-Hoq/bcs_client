"use client";

import * as React from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Building2,
  Crown,
  GraduationCap,
  Landmark,
  Scale,
  Stethoscope,
  Target,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

type Category = {
  slug: string;
  title: string;
  desc: string;
  icon: LucideIcon;
  from: string;
  to: string;
};

const categories: Category[] = [
  {
    slug: "bcs",
    title: "BCS",
    desc: "বাংলাদেশ সিভিল সার্ভিস নিয়োগ পরীক্ষা",
    icon: Crown,
    from: "#5B5BF0",
    to: "#3B36C9",
  },
  {
    slug: "bank",
    title: "Bank",
    desc: "সরকারি ও বেসরকারি ব্যাংক নিয়োগ পরীক্ষা",
    icon: Landmark,
    from: "#FF8A2B",
    to: "#F25C05",
  },
  {
    slug: "ntrca",
    title: "NTRCA",
    desc: "শিক্ষক নিবন্ধন পরীক্ষা",
    icon: GraduationCap,
    from: "#2BB673",
    to: "#1E8E4E",
  },
  {
    slug: "primary",
    title: "Primary",
    desc: "প্রাথমিক সহকারী শিক্ষক ও প্রধান শিক্ষক নিয়োগ পরীক্ষা",
    icon: BookOpen,
    from: "#FFD23C",
    to: "#FFB300",
  },
  {
    slug: "grade-9-20",
    title: "Grade 9-20",
    desc: "বিভিন্ন সরকারি মন্ত্রণালয়, অধিদপ্তর ও সংস্থার নন-ক্যাডার পরীক্ষা",
    icon: Building2,
    from: "#F0453F",
    to: "#C41E3A",
  },
  {
    slug: "bjs",
    title: "BJS",
    desc: "বাংলাদেশ জুডিশিয়াল সার্ভিস পরীক্ষা",
    icon: Scale,
    from: "#3C8DFF",
    to: "#1F6FEB",
  },
  {
    slug: "nursing",
    title: "Nursing",
    desc: "নার্সিং ও স্বাস্থ্য বিভাগের নিয়োগ পরীক্ষা",
    icon: Stethoscope,
    from: "#14B8C4",
    to: "#0E8FA0",
  },
];

export function JobCategories() {
  const scroller = React.useRef<HTMLDivElement>(null);

  function scrollBy(dir: 1 | -1) {
    const el = scroller.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  }

  return (
    <section className="border-b font-black-hind-siliguri">
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="flex flex-col items-center gap-4 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF9A1F]/15 px-3 py-1 text-xs font-semibold text-[#C46A00] dark:text-[#FFB04D]">
            <Target className="size-3.5" />
            জব ক্যাটাগরি
          </span>
          <h2 className="max-w-2xl text-balance text-3xl font-extrabold leading-tight tracking-tight md:text-5xl md:leading-[1.2]">
            অন্বেষায় কোন কোন <span className="text-[#F25C05]">চাকরির</span>{" "}
            প্রস্তুতি নিতে পারবেন?
          </h2>
          <p className="text-muted-foreground">
            টার্গেট চাকরি যেটাই হোক, প্রস্তুতি এক জায়গায়।
          </p>
        </div>

        <div className="relative mt-12">
          <div
            ref={scroller}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-1 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {categories.map((c) => (
              <a
                key={c.slug}
                href={`/exams/${c.slug}`}
                className="group flex w-56 shrink-0 snap-start flex-col items-center gap-3 rounded-3xl border bg-card px-5 py-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <span
                  className="flex size-16 items-center justify-center rounded-2xl text-white shadow-lg"
                  style={{
                    backgroundImage: `linear-gradient(135deg, ${c.from}, ${c.to})`,
                    boxShadow: `0 8px 20px ${c.to}55`,
                  }}
                >
                  <c.icon className="size-7" />
                </span>
                <h3 className="font-bold">{c.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {c.desc}
                </p>
              </a>
            ))}
          </div>

          {/* Scroll buttons */}
          <div className="mt-4 flex justify-center gap-2">
            <Button
              variant="outline"
              size="icon"
              className="rounded-full"
              aria-label="আগের ক্যাটাগরি"
              onClick={() => scrollBy(-1)}
            >
              <ArrowLeft />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="rounded-full"
              aria-label="পরের ক্যাটাগরি"
              onClick={() => scrollBy(1)}
            >
              <ArrowRight />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
