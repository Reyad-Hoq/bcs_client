"use client";

import * as React from "react";
import {
  BookOpen,
  Brain,
  Calculator,
  Cpu,
  FlaskConical,
  Globe2,
  Landmark,
  Languages,
  Leaf,
  Scale,
  Search,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Input } from "@/components/ui/input";
import { DynamicBreadcrumb } from "@/components/shared/breadCrump";

type Subject = {
  slug: string;
  name: string;
  icon: LucideIcon;
  color: string;
  questions: number; // SAMPLE count: replace with the real number from your database
};

const subjects: Subject[] = [
  {
    slug: "bangla",
    name: "বাংলা ভাষা ও সাহিত্য",
    icon: BookOpen,
    color: "#E8383D",
    questions: 120,
  },
  {
    slug: "english",
    name: "English Language & Literature",
    icon: Languages,
    color: "#1F6FEB",
    questions: 110,
  },
  {
    slug: "bangladesh",
    name: "বাংলাদেশ বিষয়াবলি",
    icon: Landmark,
    color: "#2BB673",
    questions: 150,
  },
  {
    slug: "international",
    name: "আন্তর্জাতিক বিষয়াবলি",
    icon: Globe2,
    color: "#6C5CE7",
    questions: 100,
  },
  {
    slug: "geography",
    name: "ভূগোল, পরিবেশ ও দুর্যোগ ব্যবস্থাপনা",
    icon: Leaf,
    color: "#14B8C4",
    questions: 80,
  },
  {
    slug: "science",
    name: "সাধারণ বিজ্ঞান",
    icon: FlaskConical,
    color: "#FF9A1F",
    questions: 90,
  },
  {
    slug: "ict",
    name: "কম্পিউটার ও তথ্যপ্রযুক্তি",
    icon: Cpu,
    color: "#3C8DFF",
    questions: 70,
  },
  {
    slug: "math",
    name: "গাণিতিক যুক্তি",
    icon: Calculator,
    color: "#F25C05",
    questions: 85,
  },
  {
    slug: "mental-ability",
    name: "মানসিক দক্ষতা",
    icon: Brain,
    color: "#C41E3A",
    questions: 60,
  },
  {
    slug: "ethics",
    name: "নৈতিকতা, মূল্যবোধ ও সুশাসন",
    icon: Scale,
    color: "#1E8E4E",
    questions: 50,
  },
];

const items = [
  { label: "Home", href: "/" },
  { label: "subjects", href: "/subjects" },
];

const bn = (n: number) => n.toLocaleString("bn-BD");

export default function SubjectsPage() {
  const [query, setQuery] = React.useState("");
  const shown = subjects.filter((s) =>
    s.name.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 md:py-14 font-noto-sans-bengali">
      <DynamicBreadcrumb items={items} />
      <header className="flex flex-col gap-3">
        <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl font-hind-siliguri">
          <span className="bg-gradient-to-r from-[#FFC93C] via-[#FF9A1F] to-[#E8383D] bg-clip-text text-transparent">
            বিষয়ভিত্তিক
          </span>{" "}
          পরীক্ষা
        </h1>
        <p className="max-w-xl text-muted-foreground">
          যে বিষয়ে দুর্বল, সেটি বেছে নিয়ে শুধু সেই বিষয়ের প্রশ্নে অনুশীলন
          করুন।
        </p>

        <div className="relative max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="বিষয় খুঁজুন"
            aria-label="বিষয় খুঁজুন"
            className="h-11 rounded-full pl-9"
          />
        </div>
      </header>

      {shown.length === 0 ? (
        <p className="text-muted-foreground">
          “{query}” নামে কোনো বিষয় পাওয়া যায়নি।
        </p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((s) => (
            <li key={s.slug}>
              <a
                href={`/subjects/${s.slug}`}
                className="group flex h-full items-center gap-4 rounded-3xl border bg-card p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <span
                  className="flex size-14 shrink-0 items-center justify-center rounded-2xl border"
                  style={{
                    backgroundColor: `${s.color}1f`,
                    borderColor: `${s.color}55`,
                    color: s.color,
                  }}
                >
                  <s.icon className="size-6" />
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="font-bold leading-snug font-hind-siliguri">
                    {s.name}
                  </span>
                  <span className="text-sm text-muted-foreground tabular-nums">
                    {bn(s.questions)}টি প্রশ্ন
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
