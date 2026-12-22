"use client";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Flame,
  NotebookPen,
  Target,
  Timer,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { authClient } from "@/lib/auth-client";
import SkeletonLoadingPage from "@/app/(account)/loading";
import { capitalizeFirst } from "@/lib/capitalize";

/* ---------------------------------------------------------------
   SAMPLE DATA. Replace every value below with real data from your
   API or database. Nothing here is a real user's result.
---------------------------------------------------------------- */

const stats: {
  label: string;
  value: string;
  hint: string;
  icon: LucideIcon;
  color: string;
}[] = [
  {
    label: "মোট পরীক্ষা",
    value: "১২",
    hint: "এই মাসে ৫টি",
    icon: Timer,
    color: "#1F6FEB",
  },
  {
    label: "গড় স্কোর",
    value: "৬৪%",
    hint: "গত মাসের চেয়ে +৬%",
    icon: BarChart3,
    color: "#FF9A1F",
  },
  {
    label: "সঠিক উত্তরের হার",
    value: "৭২%",
    hint: "মোট ৫৪০টি প্রশ্নে",
    icon: CheckCircle2,
    color: "#2BB673",
  },
  {
    label: "টানা অনুশীলন",
    value: "৫ দিন",
    hint: "সর্বোচ্চ ৯ দিন",
    icon: Flame,
    color: "#E8383D",
  },
];

const subjects = [
  { name: "বাংলা ভাষা ও সাহিত্য", pct: 78 },
  { name: "English Language & Literature", pct: 61 },
  { name: "বাংলাদেশ বিষয়াবলি", pct: 82 },
  { name: "আন্তর্জাতিক বিষয়াবলি", pct: 55 },
  { name: "সাধারণ বিজ্ঞান", pct: 47 },
  { name: "গাণিতিক যুক্তি", pct: 38 },
];

const recent = [
  { title: "ফুল মক টেস্ট", date: "১৫ ডিসেম্বর", score: "৭৮ / ১০০", pct: 78 },
  { title: "Rapid Fire", date: "১৩ ডিসেম্বর", score: "১৪ / ২০", pct: 70 },
  {
    title: "বাংলাদেশ বিষয়াবলি",
    date: "১১ ডিসেম্বর",
    score: "২২ / ৩০",
    pct: 73,
  },
  { title: "সাধারণ বিজ্ঞান", date: "৯ ডিসেম্বর", score: "১২ / ৩০", pct: 40 },
];

const actions = [
  { label: "মক টেস্ট দিন", href: "/mock", icon: Timer, color: "#1F6FEB" },
  { label: "Rapid Fire", href: "/rapid-fire", icon: Zap, color: "#FF9A1F" },
  {
    label: "ভুলের খাতা",
    href: "/mistakes",
    icon: NotebookPen,
    color: "#E8383D",
  },
];
/* ------------------------------------------------------------- */

// Colour by level so weak areas stand out
function tone(pct: number) {
  if (pct >= 70) return "#2BB673";
  if (pct >= 50) return "#FF9A1F";
  return "#E8383D";
}

export default function Dashboard() {
  const { data: session, isPending, error } = authClient.useSession();
  if (isPending) return <SkeletonLoadingPage />;
  if (!session?.user) return null;
  const user = session?.user || "User";

  const weak = [...subjects].sort((a, b) => a.pct - b.pct).slice(0, 2);

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-8 md:py-12">
      {/* Header */}
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight md:text-3xl">
            স্বাগতম, {capitalizeFirst(user?.name)}
          </h1>
          <p className="text-muted-foreground">
            আজকের প্রস্তুতি কেমন হচ্ছে, এক নজরে দেখে নিন।
          </p>
        </div>
        <Button
          size="lg"
          className="h-11 rounded-full bg-gradient-to-r from-[#1F6FEB] to-[#2BB673] px-5 text-white hover:opacity-90"
          render={<a href="/mock" />}
        >
          <Timer />
          নতুন মক টেস্ট
        </Button>
      </header>

      <p className="-mt-4 text-xs text-muted-foreground">
        নিচের সংখ্যাগুলো নমুনা ডেটা। আসল ডেটা যোগ করলে এগুলো বদলে যাবে।
      </p>

      {/* Stat tiles */}
      <section
        aria-label="সারসংক্ষেপ"
        className="grid grid-cols-2 gap-4 lg:grid-cols-4"
      >
        {stats.map((s) => (
          <Card key={s.label}>
            <CardContent className="flex flex-col gap-3 pt-6">
              <span
                className="flex size-10 items-center justify-center rounded-xl border"
                style={{
                  backgroundColor: `${s.color}1f`,
                  borderColor: `${s.color}55`,
                  color: s.color,
                }}
              >
                <s.icon className="size-5" />
              </span>
              <div>
                <p className="text-2xl font-extrabold tabular-nums">
                  {s.value}
                </p>
                <p className="text-sm font-medium">{s.label}</p>
                <p className="text-xs text-muted-foreground">{s.hint}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </section>

      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        {/* Subject performance */}
        <Card>
          <CardHeader>
            <CardTitle>বিষয়ভিত্তিক অগ্রগতি</CardTitle>
            <CardDescription>প্রতিটি বিষয়ে সঠিক উত্তরের হার</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            {subjects.map((s) => (
              <div key={s.name} className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="min-w-0 truncate">{s.name}</span>
                  <span className="font-semibold tabular-nums">
                    {s.pct.toLocaleString("bn-BD")}%
                  </span>
                </div>
                <div
                  role="progressbar"
                  aria-label={s.name}
                  aria-valuenow={s.pct}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="h-2.5 overflow-hidden rounded-full bg-muted"
                >
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${s.pct}%`, backgroundColor: tone(s.pct) }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="flex flex-col gap-6">
          {/* Weak areas */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="size-5 text-[#E8383D]" />
                যেখানে আরও মনোযোগ দরকার
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {weak.map((w) => (
                <a
                  key={w.name}
                  href="/subjects"
                  className="flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm transition hover:bg-muted"
                >
                  <span className="min-w-0 truncate">{w.name}</span>
                  <span
                    className="flex shrink-0 items-center gap-1 font-semibold"
                    style={{ color: tone(w.pct) }}
                  >
                    {w.pct.toLocaleString("bn-BD")}%
                    <ArrowRight className="size-4" />
                  </span>
                </a>
              ))}
            </CardContent>
          </Card>

          {/* Quick actions */}
          <Card>
            <CardHeader>
              <CardTitle>দ্রুত শুরু করুন</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-3 gap-3">
              {actions.map((a) => (
                <a
                  key={a.href}
                  href={a.href}
                  className="flex flex-col items-center gap-2 rounded-xl border px-2 py-4 text-center text-xs font-medium transition hover:-translate-y-0.5 hover:shadow-sm"
                >
                  <span
                    className="flex size-10 items-center justify-center rounded-xl"
                    style={{ backgroundColor: `${a.color}1f`, color: a.color }}
                  >
                    <a.icon className="size-5" />
                  </span>
                  {a.label}
                </a>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Recent exams */}
      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <div>
            <CardTitle>সাম্প্রতিক পরীক্ষা</CardTitle>
            <CardDescription>আপনার শেষ কয়েকটি ফলাফল</CardDescription>
          </div>
          <Button variant="ghost" size="sm" render={<a href="/results" />}>
            সব দেখুন
            <ArrowRight />
          </Button>
        </CardHeader>
        <CardContent>
          <ul className="divide-y">
            {recent.map((r) => (
              <li
                key={r.title + r.date}
                className="flex items-center justify-between gap-4 py-3"
              >
                <div className="min-w-0">
                  <p className="truncate font-medium">{r.title}</p>
                  <p className="text-xs text-muted-foreground">{r.date}</p>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <span className="text-sm tabular-nums text-muted-foreground">
                    {r.score}
                  </span>
                  <span
                    className={cn(
                      "w-14 rounded-full px-2 py-0.5 text-center text-xs font-semibold tabular-nums",
                    )}
                    style={{
                      backgroundColor: `${tone(r.pct)}22`,
                      color: tone(r.pct),
                    }}
                  >
                    {r.pct.toLocaleString("bn-BD")}%
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </main>
  );
}
