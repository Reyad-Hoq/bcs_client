"use client";

import * as React from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Lock,
  LogIn,
  RotateCcw,
  UserPlus,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { authClient } from "@/lib/auth-client";

/* ---------------------------------------------------------------
   SETTINGS
---------------------------------------------------------------- */
const FREE_LIMIT = 5; // how many questions a guest can answer before login is required
const MINUTES = 15;
const NEGATIVE = 0.5; // marks cut per wrong answer
const LOGIN_HREF = "/auth/login?next=/mock";
const SIGNUP_HREF = "/auth/signup?next=/mock";

// SAMPLE questions. Load the real set from your API (keep `correct` on the server for the full test).
const QUESTIONS = [
  {
    subject: "বাংলাদেশ বিষয়াবলি",
    q: "বাংলাদেশের সংবিধান কবে কার্যকর হয়?",
    o: [
      "৪ নভেম্বর ১৯৭২",
      "১৬ ডিসেম্বর ১৯৭২",
      "২৬ মার্চ ১৯৭২",
      "১০ এপ্রিল ১৯৭২",
    ],
    correct: 1,
    exp: "সংবিধান গৃহীত হয় ৪ নভেম্বর ১৯৭২ এবং কার্যকর হয় ১৬ ডিসেম্বর ১৯৭২।",
  },
  {
    subject: "বাংলা ভাষা ও সাহিত্য",
    q: "'বিদ্রোহী' কবিতার রচয়িতা কে?",
    o: [
      "রবীন্দ্রনাথ ঠাকুর",
      "জীবনানন্দ দাশ",
      "কাজী নজরুল ইসলাম",
      "সুকান্ত ভট্টাচার্য",
    ],
    correct: 2,
    exp: "'বিদ্রোহী' কাজী নজরুল ইসলামের কবিতা, প্রকাশিত হয় ১৯২২ সালে।",
  },
  {
    subject: "ভূগোল ও পরিবেশ",
    q: "বাংলাদেশের একমাত্র প্রবাল দ্বীপ কোনটি?",
    o: ["সোনাদিয়া", "সেন্ট মার্টিন", "হাতিয়া", "মহেশখালী"],
    correct: 1,
    exp: "সেন্ট মার্টিন বাংলাদেশের একমাত্র প্রবাল দ্বীপ।",
  },
  {
    subject: "সাধারণ বিজ্ঞান",
    q: "ভিটামিন C এর অভাবে কোন রোগ হয়?",
    o: ["রাতকানা", "স্কার্ভি", "বেরিবেরি", "রিকেটস"],
    correct: 1,
    exp: "ভিটামিন C-এর অভাবে স্কার্ভি হয়।",
  },
  {
    subject: "আন্তর্জাতিক বিষয়াবলি",
    q: "জাতিসংঘ নিরাপত্তা পরিষদের স্থায়ী সদস্য কয়টি?",
    o: ["৫", "৭", "১০", "১৫"],
    correct: 0,
    exp: "স্থায়ী সদস্য ৫টি। মোট সদস্য ১৫।",
  },
  {
    subject: "গাণিতিক যুক্তি",
    q: "২০০ এর ১৫% কত?",
    o: ["২৫", "৩০", "৩৫", "৪৫"],
    correct: 1,
    exp: "২০০ × ১৫/১০০ = ৩০।",
  },
  {
    subject: "কম্পিউটার ও তথ্যপ্রযুক্তি",
    q: "১ বাইট কত বিটের সমান?",
    o: ["৪", "৮", "১৬", "১০২৪"],
    correct: 1,
    exp: "১ বাইট = ৮ বিট।",
  },
  {
    subject: "English",
    q: "Choose the correct antonym of 'benevolent'.",
    o: ["Kind", "Generous", "Malevolent", "Gentle"],
    correct: 2,
    exp: "Benevolent means kind; its opposite is 'malevolent'.",
  },
  {
    subject: "মানসিক দক্ষতা",
    q: "সিরিজটি পূরণ করুন: ৩, ৬, ১২, ২৪, ?",
    o: ["৩০", "৩৬", "৪৮", "৫৪"],
    correct: 2,
    exp: "প্রতিটি পদ আগেরটির দ্বিগুণ। ২৪ × ২ = ৪৮।",
  },
  {
    subject: "নৈতিকতা ও সুশাসন",
    q: "বাংলাদেশে তথ্য অধিকার আইন কত সালে প্রণীত হয়?",
    o: ["২০০২", "২০০৫", "২০০৯", "২০১২"],
    correct: 2,
    exp: "তথ্য অধিকার আইন ২০০৯ সালে প্রণীত হয়।",
  },
];
/* ------------------------------------------------------------- */

const LETTERS = ["ক", "খ", "গ", "ঘ"];
const bn = (n: number) => n.toLocaleString("bn-BD");
const mmss = (s: number) => {
  const m = Math.floor(s / 60);
  const x = s % 60;
  return `${bn(m).padStart(1, "০")}:${x < 10 ? "০" : ""}${bn(x)}`;
};

export default function MockTestPage() {
  const total = QUESTIONS.length;
  const { data: session } = authClient.useSession();
  const isLoggedIn = session?.user;
  const limit = isLoggedIn ? total : FREE_LIMIT;

  const [idx, setIdx] = React.useState(0);
  const [answers, setAnswers] = React.useState<Record<number, number>>({});
  const [left, setLeft] = React.useState(MINUTES * 60);
  const [done, setDone] = React.useState(false);
  const [gate, setGate] = React.useState(false); // showing the "login to continue" card

  // Countdown
  React.useEffect(() => {
    if (done) return;
    const t = setInterval(() => setLeft((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [done]);
  React.useEffect(() => {
    if (left <= 0 && !done) setDone(true);
  }, [left, done]);

  function goTo(i: number) {
    if (i >= limit) {
      setGate(true);
      return;
    }
    setGate(false);
    setIdx(i);
  }

  function restart() {
    setIdx(0);
    setAnswers({});
    setLeft(MINUTES * 60);
    setGate(false);
    setDone(false);
  }

  /* -------------------- Result -------------------- */
  if (done) {
    const attempted = Object.keys(answers).map(Number);
    const correct = attempted.filter(
      (i) => answers[i] === QUESTIONS[i].correct,
    ).length;
    const wrong = attempted.length - correct;
    const score = Math.round((correct - wrong * NEGATIVE) * 100) / 100;

    return (
      <main className="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-10">
        <header>
          <h1 className="text-2xl font-extrabold tracking-tight md:text-3xl">
            ফলাফল
          </h1>
          <p className="text-muted-foreground">
            {isLoggedIn ? "মক টেস্ট" : "ডেমো মক টেস্ট"}
          </p>
        </header>

        <Card>
          <CardContent className="flex flex-col gap-4 pt-6">
            <p className="text-5xl font-extrabold tabular-nums">
              {bn(score)}{" "}
              <span className="text-lg font-medium text-muted-foreground">
                / {bn(limit)}
              </span>
            </p>
            <div className="grid grid-cols-3 gap-3 text-center">
              <Stat label="সঠিক" value={correct} color="#2BB673" />
              <Stat label="ভুল" value={wrong} color="#E8383D" />
              <Stat
                label="ফাঁকা"
                value={limit - attempted.length}
                color="#FF9A1F"
              />
            </div>
            <p className="text-sm text-muted-foreground">
              নেগেটিভ মার্কিং: {bn(wrong)} × {bn(NEGATIVE)} = −
              {bn(wrong * NEGATIVE)}
            </p>
          </CardContent>
        </Card>

        {!isLoggedIn && (
          <LoginGate
            title={`পুরো টেস্টে আরও ${bn(total - FREE_LIMIT)}টি প্রশ্ন আছে`}
          />
        )}

        <section aria-label="উত্তরের ব্যাখ্যা" className="flex flex-col gap-4">
          {QUESTIONS.slice(0, limit).map((q, i) => {
            const picked = answers[i];
            const status =
              picked === undefined
                ? "blank"
                : picked === q.correct
                  ? "ok"
                  : "no";
            return (
              <Card key={i}>
                <CardContent className="flex flex-col gap-3 pt-6">
                  <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                    <span>
                      প্রশ্ন {bn(i + 1)} · {q.subject}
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
                  <p className="font-medium">{q.q}</p>
                  <ul className="flex flex-col gap-2">
                    {q.o.map((opt, j) => (
                      <li
                        key={opt}
                        className={cn(
                          "flex items-center gap-3 rounded-xl border px-3 py-2 text-sm",
                          j === q.correct && "border-[#2BB673] bg-[#2BB673]/15",
                          picked === j &&
                            j !== q.correct &&
                            "border-[#E8383D] bg-[#E8383D]/15",
                        )}
                      >
                        <span className="w-5 text-xs font-semibold text-muted-foreground">
                          {LETTERS[j]}
                        </span>
                        {opt}
                        {j === q.correct && (
                          <Check className="ml-auto size-4 text-[#2BB673]" />
                        )}
                        {picked === j && j !== q.correct && (
                          <X className="ml-auto size-4 text-[#E8383D]" />
                        )}
                      </li>
                    ))}
                  </ul>
                  <p className="rounded-lg border bg-muted/40 px-3 py-2 text-sm text-muted-foreground">
                    {q.exp}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </section>

        <Button variant="outline" className="w-fit" onClick={restart}>
          <RotateCcw />
          আবার দিন
        </Button>
      </main>
    );
  }

  /* -------------------- Exam -------------------- */
  const q = QUESTIONS[idx];
  const answeredCount = Object.keys(answers).length;

  return (
    <main className="mx-auto flex max-w-2xl flex-col gap-5 px-4 pb-16">
      {/* Sticky timer bar */}
      <div className="sticky top-0 z-10 flex flex-col gap-2 bg-background/90 py-3 backdrop-blur">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground tabular-nums">
            {bn(answeredCount)} / {bn(limit)} উত্তর দেওয়া
            {!isLoggedIn && (
              <span className="ml-2 rounded-full bg-[#FFC93C]/25 px-2 py-0.5 text-xs font-semibold text-[#8A5A00] dark:text-[#FFC93C]">
                ডেমো
              </span>
            )}
          </span>
          <span
            className={cn(
              "flex items-center gap-1.5 rounded-lg border px-3 py-1 font-bold tabular-nums",
              left <= 60 && "border-[#E8383D] text-[#E8383D]",
            )}
          >
            <Clock className="size-4" />
            {mmss(Math.max(left, 0))}
          </span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#FFC93C] to-[#E8383D]"
            style={{ width: `${(answeredCount / limit) * 100}%` }}
          />
        </div>
      </div>

      {gate ? (
        <LoginGate
          title="পরের প্রশ্নগুলো দিতে লগইন করুন"
          onBack={() => goTo(Math.min(idx, limit - 1))}
        />
      ) : (
        <Card>
          <CardContent className="flex flex-col gap-4 pt-6">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>
                প্রশ্ন {bn(idx + 1)} / {bn(total)}
              </span>
              <span>{q.subject}</span>
            </div>
            <p className="text-lg font-semibold leading-snug">{q.q}</p>

            <div
              role="group"
              aria-label="উত্তর বেছে নিন"
              className="flex flex-col gap-2.5"
            >
              {q.o.map((opt, j) => {
                const sel = answers[idx] === j;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setAnswers((a) => ({ ...a, [idx]: j }))}
                    className={cn(
                      "flex items-center gap-3 rounded-xl border px-3 py-3 text-left text-sm transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                      sel
                        ? "border-[#1F6FEB] bg-[#1F6FEB]/10"
                        : "hover:border-[#1F6FEB]/60",
                    )}
                    aria-pressed={sel}
                  >
                    <span
                      className={cn(
                        "flex size-7 shrink-0 items-center justify-center rounded-full border text-xs font-semibold",
                        sel && "border-[#1F6FEB] bg-[#1F6FEB] text-white",
                      )}
                    >
                      {LETTERS[j]}
                    </span>
                    {opt}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="outline"
                disabled={idx === 0}
                onClick={() => goTo(idx - 1)}
              >
                <ArrowLeft />
                আগের
              </Button>
              <Button
                variant="ghost"
                disabled={answers[idx] === undefined}
                onClick={() =>
                  setAnswers((a) => {
                    const n = { ...a };
                    delete n[idx];
                    return n;
                  })
                }
              >
                উত্তর মুছুন
              </Button>
              <span className="flex-1" />
              {idx < total - 1 ? (
                <Button onClick={() => goTo(idx + 1)}>
                  পরের
                  <ArrowRight />
                </Button>
              ) : (
                <Button onClick={() => setDone(true)}>জমা দিন</Button>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Question palette: locked questions show a lock for guests */}
      <Card>
        <CardContent className="flex flex-col gap-3 pt-6">
          <div className="grid grid-cols-[repeat(auto-fill,minmax(44px,1fr))] gap-2">
            {QUESTIONS.map((_, i) => {
              const locked = i >= limit;
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={
                    locked
                      ? `প্রশ্ন ${bn(i + 1)} (লগইন দরকার)`
                      : `প্রশ্ন ${bn(i + 1)}`
                  }
                  className={cn(
                    "flex h-10 items-center justify-center rounded-lg border text-sm font-semibold tabular-nums",
                    answers[i] !== undefined &&
                      "border-[#1F6FEB] bg-[#1F6FEB]/10",
                    locked && "text-muted-foreground",
                    i === idx &&
                      !gate &&
                      "outline-2 outline-offset-1 outline-foreground",
                  )}
                >
                  {locked ? <Lock className="size-3.5" /> : bn(i + 1)}
                </button>
              );
            })}
          </div>
          <div className="flex justify-end">
            {/* A guest can submit the demo early */}
            <Button variant="outline" onClick={() => setDone(true)}>
              {isLoggedIn ? "জমা দিন" : "ডেমো জমা দিন"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </main>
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

function LoginGate({ title, onBack }: { title: string; onBack?: () => void }) {
  return (
    <Card className="border-[#FF9A1F]/60">
      <CardContent className="flex flex-col items-center gap-4 pt-8 pb-8 text-center">
        <span className="flex size-14 items-center justify-center rounded-2xl border border-[#FF9A1F]/50 bg-[#FF9A1F]/15 text-[#FF9A1F]">
          <Lock className="size-6" />
        </span>
        <div className="flex max-w-sm flex-col gap-1">
          <h2 className="text-xl font-extrabold">{title}</h2>
          <p className="text-sm text-muted-foreground">
            ডেমোতে প্রথম {bn(FREE_LIMIT)}টি প্রশ্ন ফ্রি। পুরো মক টেস্ট, ফলাফল
            সংরক্ষণ ও ভুলের খাতার জন্য লগইন করুন। সাইন আপ বিনামূল্যে।
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Button
            className="rounded-full bg-gradient-to-r from-[#1F6FEB] to-[#2BB673] px-5 text-white hover:opacity-90"
            render={<a href={LOGIN_HREF} />}
          >
            <LogIn />
            লগইন করুন
          </Button>
          <Button
            variant="outline"
            className="rounded-full px-5"
            render={<a href={SIGNUP_HREF} />}
          >
            <UserPlus />
            সাইন আপ করুন
          </Button>
        </div>
        {onBack && (
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft />
            ডেমো প্রশ্নে ফিরুন
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
