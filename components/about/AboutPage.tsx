// app/about/page.tsx : who we are, our goals and what we do.
// A server component: no state, so it needs no "use client".
// The wording is a starting draft. Change any text so it says what is true for you.

import {
  BarChart3,
  BookOpenCheck,
  Lightbulb,
  Megaphone,
  NotebookPen,
  Target,
  Timer,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

const goals: {
  title: string;
  body: string;
  icon: LucideIcon;
  color: string;
}[] = [
  {
    title: "গুছানো প্রস্তুতি",
    body: "কোথা থেকে শুরু করব, কী পড়ব, এই দ্বিধা কমানো। বিষয় ধরে ধরে এগিয়ে যাওয়ার সহজ পথ দেওয়া।",
    icon: BookOpenCheck,
    color: "#1F6FEB",
  },
  {
    title: "নিজেকে যাচাই",
    body: "আসল পরীক্ষার মতো সময়, নম্বর আর নেগেটিভ মার্কিংয়ে অনুশীলন, যাতে পরীক্ষার হলে অপরিচিত না লাগে।",
    icon: Target,
    color: "#FF9A1F",
  },
  {
    title: "ভুল থেকে শেখা",
    body: "ভুল উত্তরের ব্যাখ্যা পড়ে একই ভুল দ্বিতীয়বার না করা। ভুলের খাতায় দুর্বল জায়গা চোখে পড়ে।",
    icon: Lightbulb,
    color: "#2BB673",
  },
];

const activities: {
  title: string;
  body: string;
  href?: string;
  icon: LucideIcon;
  color: string;
}[] = [
  {
    title: "মক টেস্ট",
    body: "টাইমার ও নেগেটিভ মার্কিংসহ পুরো পরীক্ষার মতো অনুশীলন।",
    href: "/mock",
    icon: Timer,
    color: "#1F6FEB",
  },
  {
    title: "Rapid Fire",
    body: "প্রতি প্রশ্নে ১৫ সেকেন্ডে দ্রুত সিদ্ধান্ত নেওয়ার অভ্যাস।",
    href: "/rapid-fire",
    icon: Zap,
    color: "#FF9A1F",
  },
  {
    title: "বিষয়ভিত্তিক পরীক্ষা",
    body: "যে বিষয়ে দুর্বল, শুধু সেই বিষয়ের প্রশ্নে অনুশীলন।",
    href: "/subjects",
    icon: BookOpenCheck,
    color: "#2BB673",
  },
  {
    title: "ব্যাখ্যাসহ উত্তর",
    body: "প্রতিটি প্রশ্নের সঠিক উত্তরের সঙ্গে সংক্ষিপ্ত ব্যাখ্যা।",
    icon: Lightbulb,
    color: "#6C5CE7",
  },
  {
    title: "ভুলের খাতা ও ফলাফল",
    body: "আগের পরীক্ষাগুলোর ফল ও ভুল প্রশ্ন এক জায়গায়।",
    href: "/results",
    icon: NotebookPen,
    color: "#E8383D",
  },
  {
    title: "সার্কুলার",
    body: "চাকরির নতুন বিজ্ঞপ্তি ও আবেদনের শেষ তারিখ এক নজরে।",
    href: "/circulars",
    icon: Megaphone,
    color: "#F25C05",
  },
];

const principles = [
  {
    title: "প্রশ্নে ভুল পেলে জানান",
    body: "কোনো প্রশ্ন বা উত্তরে ভুল চোখে পড়লে যোগাযোগ পেজ থেকে জানাতে পারেন। আমরা যাচাই করে ঠিক করি।",
  },
  {
    title: "মুখস্থ নয়, বোঝা",
    body: "শুধু সঠিক অপশন নয়, কেন সেটি সঠিক তা জানানোর চেষ্টা থাকে।",
  },
  {
    title: "সবার জন্য সহজ",
    body: "মোবাইলে সহজে চলে, বাংলায় লেখা। আপাতত সব মক পরীক্ষা বিনামূল্যে।",
  },
];

export default function AboutPage() {
  return (
    <main>
      {/* Intro */}
      <section className="relative isolate overflow-hidden border-b">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 [background-image:radial-gradient(55%_50%_at_15%_0%,rgba(31,111,235,0.18),transparent),radial-gradient(45%_45%_at_90%_20%,rgba(232,56,61,0.12),transparent)]"
        />
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-5 px-4 py-16 text-center md:py-24">
          <span className="rounded-full border bg-background/70 px-4 py-1.5 text-sm backdrop-blur">
            আমাদের সম্পর্কে
          </span>
          <h1 className="text-balance text-4xl font-extrabold leading-tight tracking-tight md:text-6xl md:leading-[1.15]">
            চাকরির প্রস্তুতি হোক{" "}
            <span className="bg-gradient-to-r from-[#FFC93C] via-[#FF9A1F] to-[#E8383D] bg-clip-text text-transparent">
              গুছানো ও আত্মবিশ্বাসী
            </span>
          </h1>
          <p className="max-w-2xl text-balance text-muted-foreground md:text-lg">
            “অন্বেষা” মানে খোঁজ। সঠিক উত্তরের খোঁজ, নিজের দুর্বলতার খোঁজ, আর
            লক্ষ্যে পৌঁছানোর পথের খোঁজ। বিসিএস, ব্যাংক, প্রাইমারি, এনটিআরসিএ-সহ
            সব চাকরির পরীক্ষার প্রস্তুতি আমরা এক জায়গায় সাজিয়ে দিতে চাই।
          </p>
        </div>
      </section>

      {/* Goals */}
      <section className="border-b">
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
          <div className="mx-auto mb-10 flex max-w-2xl flex-col items-center gap-3 text-center">
            <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
              আমাদের <span className="text-[#F25C05]">লক্ষ্য</span>
            </h2>
            <p className="text-muted-foreground">
              প্রতিটি চাকরিপ্রার্থী যেন নিজের প্রস্তুতির অবস্থা বুঝে সঠিক পথে
              এগোতে পারেন।
            </p>
          </div>

          <ul className="grid gap-5 md:grid-cols-3">
            {goals.map((g) => (
              <li
                key={g.title}
                className="flex flex-col gap-3 rounded-3xl border bg-card p-6 shadow-sm"
              >
                <span
                  className="flex size-12 items-center justify-center rounded-2xl border"
                  style={{
                    backgroundColor: `${g.color}1f`,
                    borderColor: `${g.color}55`,
                    color: g.color,
                  }}
                >
                  <g.icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="text-lg font-bold">{g.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {g.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Activities */}
      <section className="border-b bg-muted/30">
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
          <div className="mx-auto mb-10 flex max-w-2xl flex-col items-center gap-3 text-center">
            <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
              আমাদের <span className="text-[#F25C05]">কার্যক্রম</span>
            </h2>
            <p className="text-muted-foreground">
              প্রস্তুতির প্রতিটি ধাপের জন্য যা যা রয়েছে।
            </p>
          </div>

          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {activities.map((a) => {
              const inner = (
                <>
                  <span
                    className="flex size-12 shrink-0 items-center justify-center rounded-2xl"
                    style={{ backgroundColor: `${a.color}1f`, color: a.color }}
                  >
                    <a.icon className="size-6" aria-hidden="true" />
                  </span>
                  <span className="flex min-w-0 flex-col gap-1">
                    <span className="font-bold">{a.title}</span>
                    <span className="text-sm leading-relaxed text-muted-foreground">
                      {a.body}
                    </span>
                  </span>
                </>
              );
              const cls =
                "flex h-full items-start gap-4 rounded-3xl border bg-card p-5";
              return (
                <li key={a.title}>
                  {a.href ? (
                    <a
                      href={a.href}
                      className={`${cls} transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`}
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className={cls}>{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Principles */}
      <section className="border-b">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:py-20 lg:grid-cols-[1fr_1.4fr]">
          <div className="flex flex-col gap-3">
            <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
              আমরা যেভাবে <span className="text-[#F25C05]">কাজ করি</span>
            </h2>
            <p className="text-muted-foreground">
              প্রস্তুতির প্ল্যাটফর্মে আস্থা সবচেয়ে জরুরি। তাই কয়েকটি নীতি আমরা
              মেনে চলার চেষ্টা করি।
            </p>
          </div>
          <ol className="flex flex-col gap-4">
            {principles.map((p) => (
              <li key={p.title} className="rounded-2xl border bg-card p-5">
                <h3 className="font-bold">{p.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {p.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Call to action */}
      <section>
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 px-4 py-16 text-center md:py-20">
          <BarChart3 className="size-9 text-[#1F6FEB]" aria-hidden="true" />
          <h2 className="text-balance text-3xl font-extrabold tracking-tight md:text-4xl">
            আজ থেকেই প্রস্তুতি শুরু করুন
          </h2>
          <p className="text-muted-foreground">
            সাইন আপ বিনামূল্যে। প্রথম মক টেস্টেই জানতে পারবেন আপনি কোথায় আছেন।
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              size="lg"
              className="h-12 rounded-full bg-gradient-to-r from-[#1F6FEB] to-[#2BB673] px-6 text-white hover:opacity-90"
              render={<a href="/signup" />}
            >
              ফ্রি সাইন আপ করুন
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-12 rounded-full px-6"
              render={<a href="/contact" />}
            >
              যোগাযোগ করুন
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
