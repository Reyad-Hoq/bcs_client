"use client"

// app/(account)/results/page.tsx : the list of all my past results

import * as React from "react"
import { ArrowRight, BarChart3, Timer } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { api, ApiError } from "@/lib/api"

type Row = {
  id: string
  mode: "mock" | "subject" | "rapid_fire"
  score: string // Postgres numeric arrives as a string
  total_questions: number
  submitted_at: string
}

const MODE_LABEL = { mock: "মক টেস্ট", subject: "বিষয়ভিত্তিক পরীক্ষা", rapid_fire: "Rapid Fire" } as const
const bn = (n: number) => n.toLocaleString("bn-BD")

function tone(pct: number) {
  return pct >= 70 ? "#2BB673" : pct >= 50 ? "#FF9A1F" : "#E8383D"
}

export default function ResultsPage() {
  const [rows, setRows] = React.useState<Row[] | null>(null)
  const [error, setError] = React.useState("")

  React.useEffect(() => {
    api<{ attempts: Row[] }>("/api/me/attempts")
      .then((d) => setRows(d.attempts))
      .catch((e: unknown) => {
        // Not logged in: send to login and come back here afterwards
        if (e instanceof ApiError && e.status === 401) {
          window.location.href = "/login?next=/results"
          return
        }
        setError(e instanceof Error ? e.message : "ফলাফল লোড করা যায়নি।")
      })
  }, [])

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <header>
        <h1 className="text-2xl font-extrabold tracking-tight md:text-3xl">আমার ফলাফল</h1>
        <p className="text-muted-foreground">আপনার দেওয়া সব পরীক্ষার ফলাফল এখানে পাবেন।</p>
      </header>

      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}

      {rows === null && !error && (
        <div role="status" aria-busy="true" className="flex flex-col gap-3">
          <span className="sr-only">লোড হচ্ছে...</span>
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-20 w-full rounded-xl" />
          ))}
        </div>
      )}

      {rows && rows.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center gap-4 pt-8 pb-8 text-center">
            <span className="flex size-14 items-center justify-center rounded-2xl bg-muted">
              <BarChart3 className="size-6 text-muted-foreground" />
            </span>
            <div>
              <p className="font-bold">এখনও কোনো পরীক্ষা দেননি</p>
              <p className="text-sm text-muted-foreground">প্রথম পরীক্ষা দিলেই ফলাফল এখানে জমা হবে।</p>
            </div>
            <Button className="rounded-full" render={<a href="/mock" />}>
              <Timer />
              মক টেস্ট দিন
            </Button>
          </CardContent>
        </Card>
      )}

      {rows && rows.length > 0 && (
        <ul className="flex flex-col gap-3">
          {rows.map((r) => {
            const score = Number(r.score)
            const pct = Math.max(0, Math.round((score / r.total_questions) * 100))
            return (
              <li key={r.id}>
                <a
                  href={`/results/${r.id}`}
                  className="flex items-center gap-4 rounded-2xl border bg-card p-4 transition hover:-translate-y-0.5 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <span
                    className="flex size-14 shrink-0 items-center justify-center rounded-xl text-sm font-bold tabular-nums"
                    style={{ backgroundColor: `${tone(pct)}22`, color: tone(pct) }}
                  >
                    {bn(pct)}%
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-bold">{MODE_LABEL[r.mode]}</span>
                    <span className="block text-sm text-muted-foreground">
                      {new Date(r.submitted_at).toLocaleDateString("bn-BD", { day: "numeric", month: "long", year: "numeric" })}
                    </span>
                  </span>
                  <span className="shrink-0 text-sm tabular-nums text-muted-foreground">
                    {bn(score)} / {bn(r.total_questions)}
                  </span>
                  <ArrowRight className="size-4 shrink-0 text-muted-foreground" />
                </a>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}