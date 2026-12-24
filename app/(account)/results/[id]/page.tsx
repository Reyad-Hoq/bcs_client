"use client";

// app/(account)/results/[id]/page.tsx : result of ONE exam, with answers and explanations

import * as React from "react";
import { ArrowLeft, Check, RotateCcw, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { api, ApiError } from "@/lib/api";
import { cn } from "@/lib/utils";

type Option = {
  id: string;
  position: number;
  body: string;
  isCorrect: boolean;
};
type Item = {
  id: string;
  body: string;
  explanation: string | null;
  selected_option_id: string | null;
  is_correct: boolean | null;
  options: Option[];
};
type Result = {
  summary: {
    score: string;
    correct: number;
    wrong: number;
    blank: number;
    total: number;
    negativeMark: string;
  };
  questions: Item[];
};

const LETTERS = ["ক", "খ", "গ", "ঘ"];
const bn = (n: number) => n.toLocaleString("bn-BD");
type Filter = "all" | "wrong" | "blank";

export default function AttemptResultPage({
  attemptId,
}: {
  attemptId: string;
}) {
  const [data, setData] = React.useState<Result | null>(null);
  const [error, setError] = React.useState("");
  const [filter, setFilter] = React.useState<Filter>("all");

  React.useEffect(() => {
    api<Result>(`/api/attempts/${attemptId}/result`)
      .then(setData)
      .catch((e: unknown) => {
        if (e instanceof ApiError && e.status === 401) {
          window.location.href = `/login?next=/results/${attemptId}`;
          return;
        }
        setError(e instanceof Error ? e.message : "ফলাফল লোড করা যায়নি।");
      });
  }, [attemptId]);

  const back = (
    <Button
      variant="ghost"
      size="sm"
      className="w-fit"
      render={<a href="/results" />}
    >
      <ArrowLeft />
      সব ফলাফল
    </Button>
  );

  if (error) {
    return (
      <div className="mx-auto flex max-w-3xl flex-col gap-4">
        {back}
        <p role="alert" className="text-destructive">
          {error}
        </p>
      </div>
    );
  }

  if (!data) {
    return (
      <div
        role="status"
        aria-busy="true"
        className="mx-auto flex max-w-3xl flex-col gap-4"
      >
        <span className="sr-only">লোড হচ্ছে...</span>
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-44 w-full rounded-xl" />
        <Skeleton className="h-64 w-full rounded-xl" />
      </div>
    );
  }

  const { summary: s, questions } = data;
  const score = Number(s.score);
  const pct = Math.max(0, Math.round((score / s.total) * 100));
  const wrongMarks = Math.round(s.wrong * Number(s.negativeMark) * 100) / 100;

  const shown = questions.filter((q) =>
    filter === "all"
      ? true
      : filter === "wrong"
        ? q.is_correct === false
        : q.selected_option_id === null,
  );

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      {back}
      <header>
        <h1 className="text-2xl font-extrabold tracking-tight md:text-3xl">
          ফলাফল
        </h1>
      </header>

      {/* Summary */}
      <Card>
        <CardContent className="flex flex-col gap-4 pt-6">
          <div className="flex items-baseline gap-3">
            <p className="text-5xl font-extrabold tabular-nums">{bn(score)}</p>
            <p className="text-lg text-muted-foreground tabular-nums">
              / {bn(s.total)} · {bn(pct)}%
            </p>
          </div>
          <div
            className="h-2.5 overflow-hidden rounded-full bg-muted"
            role="presentation"
          >
            <div
              className="h-full rounded-full"
              style={{
                width: `${pct}%`,
                backgroundColor:
                  pct >= 70 ? "#2BB673" : pct >= 50 ? "#FF9A1F" : "#E8383D",
              }}
            />
          </div>
          <div className="grid grid-cols-3 gap-3 text-center">
            <Stat label="সঠিক" value={s.correct} color="#2BB673" />
            <Stat label="ভুল" value={s.wrong} color="#E8383D" />
            <Stat label="ফাঁকা" value={s.blank} color="#FF9A1F" />
          </div>
          <p className="text-sm text-muted-foreground">
            নেগেটিভ মার্কিং: {bn(s.wrong)} × {bn(Number(s.negativeMark))} = −
            {bn(wrongMarks)}
          </p>
        </CardContent>
      </Card>

      {/* Filter */}
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="প্রশ্ন ফিল্টার"
      >
        {(
          [
            ["all", `সব প্রশ্ন (${bn(questions.length)})`],
            ["wrong", `শুধু ভুল (${bn(s.wrong)})`],
            ["blank", `শুধু ফাঁকা (${bn(s.blank)})`],
          ] as const
        ).map(([key, label]) => (
          <Button
            key={key}
            variant="outline"
            size="sm"
            aria-pressed={filter === key}
            className={cn(
              "rounded-full",
              filter === key && "border-[#1F6FEB] bg-[#1F6FEB]/10",
            )}
            onClick={() => setFilter(key)}
          >
            {label}
          </Button>
        ))}
      </div>

      {/* Question review */}
      <section aria-label="উত্তরের ব্যাখ্যা" className="flex flex-col gap-4">
        {shown.length === 0 && (
          <p className="text-muted-foreground">এই ফিল্টারে কোনো প্রশ্ন নেই।</p>
        )}
        {shown.map((q) => {
          const status =
            q.selected_option_id === null
              ? "blank"
              : q.is_correct
                ? "ok"
                : "no";
          return (
            <Card key={q.id}>
              <CardContent className="flex flex-col gap-3 pt-6">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">
                    প্রশ্ন {bn(questions.indexOf(q) + 1)}
                  </span>
                  <span
                    className="rounded-full px-2 py-0.5 font-semibold"
                    style={{
                      color:
                        status === "ok"
                          ? "#2BB673"
                          : status === "no"
                            ? "#E8383D"
                            : "#C46A00",
                      backgroundColor:
                        status === "ok"
                          ? "#2BB67320"
                          : status === "no"
                            ? "#E8383D20"
                            : "#FF9A1F20",
                    }}
                  >
                    {status === "ok"
                      ? "সঠিক"
                      : status === "no"
                        ? "ভুল"
                        : "ফাঁকা"}
                  </span>
                </div>
                <p className="font-medium leading-snug">{q.body}</p>
                <ul className="flex flex-col gap-2">
                  {q.options.map((o, j) => {
                    const picked = q.selected_option_id === o.id;
                    return (
                      <li
                        key={o.id}
                        className={cn(
                          "flex items-center gap-3 rounded-xl border px-3 py-2 text-sm",
                          o.isCorrect && "border-[#2BB673] bg-[#2BB673]/15",
                          picked &&
                            !o.isCorrect &&
                            "border-[#E8383D] bg-[#E8383D]/15",
                        )}
                      >
                        <span className="w-5 text-xs font-semibold text-muted-foreground">
                          {LETTERS[j]}
                        </span>
                        {o.body}
                        {o.isCorrect && (
                          <Check
                            className="ml-auto size-4 text-[#2BB673]"
                            aria-label="সঠিক উত্তর"
                          />
                        )}
                        {picked && !o.isCorrect && (
                          <X
                            className="ml-auto size-4 text-[#E8383D]"
                            aria-label="আপনার উত্তর"
                          />
                        )}
                      </li>
                    );
                  })}
                </ul>
                {q.explanation && (
                  <p className="rounded-lg border bg-muted/40 px-3 py-2 text-sm text-muted-foreground">
                    {q.explanation}
                  </p>
                )}
              </CardContent>
            </Card>
          );
        })}
      </section>

      <div className="flex flex-wrap gap-3">
        <Button render={<a href="/mock" />}>
          <RotateCcw />
          আবার পরীক্ষা দিন
        </Button>
        <Button variant="outline" render={<a href="/mistakes" />}>
          ভুলের খাতা
        </Button>
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div className="rounded-xl border px-3 py-2">
      <p className="text-2xl font-extrabold tabular-nums" style={{ color }}>
        {bn(value)}
      </p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  );
}
