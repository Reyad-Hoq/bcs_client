"use client"

// app/circulars/page.tsx : public job circulars as cards

import * as React from "react"
import { ArrowUpRight, CalendarClock, Megaphone, Search, Users } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Skeleton } from "@/components/ui/skeleton"
import { api } from "@/lib/api"
import { cn } from "@/lib/utils"

type Circular = {
  id: number
  title: string
  organization: string | null
  category: string | null
  vacancies: number | null
  summary: string | null
  url: string | null
  deadline: string | null // "YYYY-MM-DD"
  publishedAt: string // "YYYY-MM-DD"
}

// slug must match the `category` you save in the circulars table
const CATEGORIES = [
  { slug: "all", label: "সব", color: "#64748B" },
  { slug: "bcs", label: "BCS", color: "#5B5BF0" },
  { slug: "bank", label: "Bank", color: "#F25C05" },
  { slug: "primary", label: "Primary", color: "#E0A100" },
  { slug: "ntrca", label: "NTRCA", color: "#1E8E4E" },
  { slug: "grade-9-20", label: "Grade 9-20", color: "#C41E3A" },
  { slug: "bjs", label: "BJS", color: "#1F6FEB" },
  { slug: "nursing", label: "Nursing", color: "#0E8FA0" },
]
const colorOf = (slug: string | null) => CATEGORIES.find((c) => c.slug === slug)?.color ?? "#64748B"
const labelOf = (slug: string | null) => CATEGORIES.find((c) => c.slug === slug)?.label ?? slug ?? ""

const bn = (n: number) => n.toLocaleString("bn-BD")
const day = (iso: string) => new Date(`${iso}T00:00:00`) // local midnight, no time zone shift
const fmt = (iso: string) => day(iso).toLocaleDateString("bn-BD", { day: "numeric", month: "long", year: "numeric" })

/** Days from today until the deadline. Negative once it has passed. */
function daysLeft(deadline: string) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return Math.round((day(deadline).getTime() - today.getTime()) / 86_400_000)
}

function DeadlineBadge({ deadline }: { deadline: string | null }) {
  if (!deadline) return <span className="text-xs text-muted-foreground">শেষ তারিখ জানানো হয়নি</span>
  const left = daysLeft(deadline)
  const [text, color] =
    left < 0 ? ["মেয়াদ শেষ", "#64748B"] : left === 0 ? ["আজই শেষ দিন", "#E8383D"] : left <= 3 ? [`আর ${bn(left)} দিন`, "#E8383D"] : left <= 7 ? [`আর ${bn(left)} দিন`, "#FF9A1F"] : [`আর ${bn(left)} দিন`, "#2BB673"]
  return (
    <span className="rounded-full px-2.5 py-0.5 text-xs font-semibold" style={{ color, backgroundColor: `${color}22` }}>
      {text}
    </span>
  )
}

export default function CircularsPage() {
  const [items, setItems] = React.useState<Circular[] | null>(null)
  const [error, setError] = React.useState("")
  const [category, setCategory] = React.useState("all")
  const [query, setQuery] = React.useState("")

  const load = React.useCallback(() => {
    setItems(null)
    setError("")
    api<{ circulars: Circular[] }>("/api/circulars")
      .then((d) => setItems(d.circulars))
      .catch((e: unknown) => setError(e instanceof Error ? e.message : "সার্কুলার লোড করা যায়নি।"))
  }, [])
  React.useEffect(load, [load])

  const q = query.trim().toLowerCase()
  const shown = (items ?? []).filter(
    (c) =>
      (category === "all" || c.category === category) &&
      (!q || c.title.toLowerCase().includes(q) || (c.organization ?? "").toLowerCase().includes(q))
  )

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 md:py-14 font-noto-sans-bengali">
      <header className="flex flex-col gap-3">
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#E8383D]/15 px-3 py-1 text-sm text-[#E8383D] font-hind-siliguri font-semibold">
          <Megaphone className="size-3.5" />
          জব বিজ্ঞপ্তি 
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">
          চাকরির{" "}
          <span className="bg-gradient-to-r from-[#FFC93C] via-[#FF9A1F] to-[#E8383D] bg-clip-text text-transparent">নতুন বিজ্ঞপ্তি</span>
        </h1>
        <p className="max-w-xl text-muted-foreground">আবেদনের শেষ তারিখ মিস না করতে এক জায়গায় সব সার্কুলার দেখুন।</p>

        <div className="relative mt-2 max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="প্রতিষ্ঠান বা পদের নাম খুঁজুন"
            aria-label="সার্কুলার খুঁজুন"
            className="h-11 rounded-full pl-9"
          />
        </div>

        <div role="group" aria-label="ক্যাটাগরি" className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <Button
              key={c.slug}
              variant="outline"
              size="sm"
              aria-pressed={category === c.slug}
              onClick={() => setCategory(c.slug)}
              className={cn("rounded-full", category === c.slug && "border-foreground bg-foreground/10")}
            >
              {c.label}
            </Button>
          ))}
        </div>
      </header>

      {error && (
        <div role="alert" className="flex flex-col items-start gap-3 rounded-xl border border-red-500/40 p-5">
          <p className="text-red-500">{error}</p>
          <Button variant="outline" onClick={load}>
            আবার চেষ্টা করুন
          </Button>
        </div>
      )}

      {items === null && !error && (
        <div role="status" aria-busy="true" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <span className="sr-only">লোড হচ্ছে...</span>
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-60 w-full rounded-3xl" />
          ))}
        </div>
      )}

      {items && shown.length === 0 && (
        <p className="text-muted-foreground">{items.length === 0 ? "এখন কোনো সার্কুলার নেই।" : "এই ফিল্টারে কোনো সার্কুলার পাওয়া যায়নি।"}</p>
      )}

      {items && shown.length > 0 && (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((c) => {
            const expired = c.deadline !== null && daysLeft(c.deadline) < 0
            return (
              <li key={c.id}>
                <article className={cn("flex h-full flex-col gap-3 rounded-3xl border bg-card p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md", expired && "opacity-70")}>
                  <div className="flex items-center justify-between gap-2">
                    {c.category && (
                      <span className="rounded-full px-2.5 py-0.5 text-xs font-bold" style={{ color: colorOf(c.category), backgroundColor: `${colorOf(c.category)}22` }}>
                        {labelOf(c.category)}
                      </span>
                    )}
                    <DeadlineBadge deadline={c.deadline} />
                  </div>

                  <div className="min-w-0">
                    <h2 className="text-lg font-bold leading-snug">{c.title}</h2>
                    {c.organization && <p className="mt-0.5 text-sm text-muted-foreground">{c.organization}</p>}
                  </div>

                  {c.summary && <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">{c.summary}</p>}

                  <dl className="mt-auto flex flex-col gap-1.5 border-t pt-3 text-sm">
                    {c.vacancies !== null && (
                      <div className="flex items-center gap-2">
                        <Users className="size-4 text-muted-foreground" aria-hidden="true" />
                        <dt className="text-muted-foreground">পদ সংখ্যা</dt>
                        <dd className="ml-auto font-semibold tabular-nums">{bn(c.vacancies)}</dd>
                      </div>
                    )}
                    {c.deadline && (
                      <div className="flex items-center gap-2">
                        <CalendarClock className="size-4 text-muted-foreground" aria-hidden="true" />
                        <dt className="text-muted-foreground">আবেদনের শেষ তারিখ</dt>
                        <dd className="ml-auto font-semibold">{fmt(c.deadline)}</dd>
                      </div>
                    )}
                    <p className="text-xs text-muted-foreground">প্রকাশ: {fmt(c.publishedAt)}</p>
                  </dl>

                  {c.url && (
                    <Button variant="outline" className="rounded-full" render={<a href={c.url} target="_blank" rel="noopener noreferrer" />}>
                      বিস্তারিত দেখুন
                      <ArrowUpRight />
                    </Button>
                  )}
                </article>
              </li>
            )
          })}
        </ul>
      )}
    </main>
  )
}