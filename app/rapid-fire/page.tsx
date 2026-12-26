"use client";

import * as React from "react";
import { Check, Flame, RotateCcw, Timer, X, Zap } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { RapidFireDes } from "@/components/subjects/RapidFireDes";
import { DynamicBreadcrumb } from "@/components/shared/breadCrump";

/* ---------------------------------------------------------------
   SETTINGS
---------------------------------------------------------------- */
const SECONDS = 15; // time per question
const REVEAL_MS = 900; // how long the right/wrong colours show before the next question

// SAMPLE questions. Load a random set from your API instead.
const QUESTIONS = [
  {
    q: "বাংলাদেশের একমাত্র প্রবাল দ্বীপ কোনটি?",
    o: ["সোনাদিয়া", "সেন্ট মার্টিন", "হাতিয়া", "মহেশখালী"],
    correct: 1,
  },
  {
    q: "'বিদ্রোহী' কবিতার রচয়িতা কে?",
    o: [
      "রবীন্দ্রনাথ ঠাকুর",
      "জীবনানন্দ দাশ",
      "কাজী নজরুল ইসলাম",
      "সুকান্ত ভট্টাচার্য",
    ],
    correct: 2,
  },
  {
    q: "সার্কের সচিবালয় কোথায়?",
    o: ["ঢাকা", "নয়াদিল্লি", "কাঠমান্ডু", "কলম্বো"],
    correct: 2,
  },
  {
    q: "সোডিয়ামের রাসায়নিক প্রতীক কোনটি?",
    o: ["So", "Sd", "Na", "S"],
    correct: 2,
  },
  { q: "১ বাইট কত বিটের সমান?", o: ["৪", "৮", "১৬", "১০২৪"], correct: 1 },
  {
    q: "জাতীয় সংসদের সাধারণ আসন সংখ্যা কত?",
    o: ["৩৫০", "৩০০", "৩৩০", "২৫০"],
    correct: 1,
  },
  {
    q: "বিশ্ব পরিবেশ দিবস কবে?",
    o: ["২২ মার্চ", "২২ এপ্রিল", "৫ জুন", "১৬ সেপ্টেম্বর"],
    correct: 2,
  },
  {
    q: "ইনসুলিন কোন অঙ্গ থেকে নিঃসৃত হয়?",
    o: ["যকৃৎ", "অগ্ন্যাশয়", "কিডনি", "থাইরয়েড"],
    correct: 1,
  },
  { q: "সিরিজ: ৩, ৬, ১২, ২৪, ?", o: ["৩০", "৩৬", "৪৮", "৫৪"], correct: 2 },
  {
    q: "দুর্নীতি দমন কমিশন (দুদক) কত সালে প্রতিষ্ঠিত হয়?",
    o: ["১৯৯৬", "২০০১", "২০০৪", "২০০৯"],
    correct: 2,
  },
];
/* ------------------------------------------------------------- */

const LETTERS = ["ক", "খ", "গ", "ঘ"];
const bn = (n: number) => n.toLocaleString("bn-BD");

type Phase = "start" | "play" | "end";
type Miss = { q: string; picked: number | null; correct: number; o: string[] };

export default function RapidFirePage() {
  const [phase, setPhase] = React.useState<Phase>("start");
  const [i, setI] = React.useState(0);
  const [leftMs, setLeftMs] = React.useState(SECONDS * 1000);
  const [picked, setPicked] = React.useState<number | null>(null); // -1 means timed out
  const [streak, setStreak] = React.useState(0);
  const [best, setBest] = React.useState(0);
  const [right, setRight] = React.useState(0);
  const [misses, setMisses] = React.useState<Miss[]>([]);

  const total = QUESTIONS.length;
  const revealed = picked !== null;

  const items = [
    { label: "Home", href: "/" },
    { label: "Rapid-fire", href: "/rapid-fire" },
  ];

  function begin() {
    setI(0);
    setLeftMs(SECONDS * 1000);
    setPicked(null);
    setStreak(0);
    setBest(0);
    setRight(0);
    setMisses([]);
    setPhase("play");
  }

  const answer = React.useCallback(
    (choice: number) => {
      // One answer per question, it cannot be changed
      if (picked !== null) return;
      const q = QUESTIONS[i];
      setPicked(choice);
      if (choice === q.correct) {
        setRight((r) => r + 1);
        setStreak((s) => {
          const n = s + 1;
          setBest((b) => Math.max(b, n));
          return n;
        });
      } else {
        setStreak(0);
        setMisses((m) => [
          ...m,
          {
            q: q.q,
            picked: choice === -1 ? null : choice,
            correct: q.correct,
            o: q.o,
          },
        ]);
      }
    },
    [picked, i],
  );

  // Countdown for the current question
  React.useEffect(() => {
    if (phase !== "play" || revealed) return;
    const t = setInterval(() => setLeftMs((ms) => ms - 100), 100);
    return () => clearInterval(t);
  }, [phase, revealed, i]);

  React.useEffect(() => {
    if (phase === "play" && !revealed && leftMs <= 0) answer(-1);
  }, [leftMs, phase, revealed, answer]);

  // After the reveal, go to the next question automatically
  React.useEffect(() => {
    if (!revealed) return;
    const t = setTimeout(() => {
      if (i + 1 >= total) {
        setPhase("end");
      } else {
        setI((n) => n + 1);
        setPicked(null);
        setLeftMs(SECONDS * 1000);
      }
    }, REVEAL_MS);
    return () => clearTimeout(t);
  }, [revealed, i, total]);

  /* -------------------- Start -------------------- */
  if (phase === "start") {
    return (
      <main className="mx-auto flex max-w-xl flex-col items-center gap-6 px-4 py-14 text-center">
        <span className="flex size-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FFC93C] to-[#E8383D] text-white shadow-lg">
          <Zap className="size-8" />
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">
          Rapid Fire
        </h1>
        <p className="text-muted-foreground">
          দ্রুত ভাবুন, দ্রুত উত্তর দিন। প্রতিটি প্রশ্নে মাত্র {bn(SECONDS)}{" "}
          সেকেন্ড।
        </p>

        <RapidFireDes />

        <Card className="w-full text-left">
          <CardContent className="flex flex-col gap-3 pt-6 text-sm">
            <Rule>
              {bn(total)}টি প্রশ্ন, প্রতিটিতে {bn(SECONDS)} সেকেন্ড।
            </Rule>
            <Rule>একবার উত্তর দিলে আর বদলানো যাবে না।</Rule>
            <Rule>সময় শেষ হলে প্রশ্নটি ভুল ধরা হবে এবং পরের প্রশ্ন আসবে।</Rule>
            <Rule>পরপর সঠিক উত্তরে streak বাড়বে।</Rule>
          </CardContent>
        </Card>

        <Button
          size="lg"
          className="h-12 rounded-full bg-gradient-to-r from-[#FFC93C] to-[#E8383D] px-8 text-white hover:opacity-90"
          onClick={begin}
        >
          <Zap />
          শুরু করুন
        </Button>
      </main>
    );
  }

  /* -------------------- End -------------------- */
  if (phase === "end") {
    return (
      <main className="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-10">
        <header>
          <h1 className="text-2xl font-extrabold tracking-tight md:text-3xl">
            Rapid Fire শেষ
          </h1>
        </header>

        <Card>
          <CardContent className="flex flex-col gap-4 pt-6">
            <p className="text-5xl font-extrabold tabular-nums">
              {bn(right)}{" "}
              <span className="text-lg font-medium text-muted-foreground">
                / {bn(total)}
              </span>
            </p>
            <div className="grid grid-cols-3 gap-3 text-center">
              <Stat label="সঠিক" value={right} color="#2BB673" />
              <Stat label="ভুল" value={misses.length} color="#E8383D" />
              <Stat label="সেরা streak" value={best} color="#FF9A1F" />
            </div>
          </CardContent>
        </Card>

        {misses.length > 0 && (
          <section aria-label="ভুল প্রশ্ন" className="flex flex-col gap-3">
            <h2 className="font-bold">যে প্রশ্নগুলো ভুল হয়েছে</h2>
            {misses.map((m) => (
              <Card key={m.q}>
                <CardContent className="flex flex-col gap-2 pt-6 text-sm">
                  <p className="font-medium">{m.q}</p>
                  <p className="flex items-center gap-2 text-[#E8383D]">
                    <X className="size-4 shrink-0" />
                    আপনার উত্তর:{" "}
                    {m.picked === null
                      ? "সময় শেষ, উত্তর দেননি"
                      : m.o[m.picked]}
                  </p>
                  <p className="flex items-center gap-2 text-[#2BB673]">
                    <Check className="size-4 shrink-0" />
                    সঠিক উত্তর: {m.o[m.correct]}
                  </p>
                </CardContent>
              </Card>
            ))}
          </section>
        )}

        <div className="flex flex-wrap gap-3">
          <Button onClick={begin}>
            <RotateCcw />
            আবার খেলুন
          </Button>
          <Button variant="outline" render={<a href="/subjects" />}>
            বিষয়ভিত্তিক পরীক্ষা
          </Button>
        </div>
      </main>
    );
  }

  /* -------------------- Play -------------------- */
  const q = QUESTIONS[i];
  const pct = Math.max(0, (leftMs / (SECONDS * 1000)) * 100);
  const low = leftMs <= 5000;

  return (
    <main className="mx-auto flex max-w-xl flex-col gap-5 px-4 py-6">
      <DynamicBreadcrumb items={items} />
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground tabular-nums">
          প্রশ্ন {bn(i + 1)} / {bn(total)}
        </span>
        <span
          className="flex items-center gap-1.5 font-bold text-[#E8383D]"
          aria-live="polite"
        >
          <Flame className="size-4" />
          streak {bn(streak)}
        </span>
      </div>

      {/* Time bar */}
      <div className="flex items-center gap-3">
        <Timer className={cn("size-5 shrink-0", low && "text-[#E8383D]")} />
        <div
          role="progressbar"
          aria-label="বাকি সময়"
          aria-valuenow={Math.ceil(leftMs / 1000)}
          aria-valuemin={0}
          aria-valuemax={SECONDS}
          className="h-2.5 flex-1 overflow-hidden rounded-full bg-muted"
        >
          <div
            className={cn(
              "h-full rounded-full transition-[width] duration-100 ease-linear",
              low ? "bg-[#E8383D]" : "bg-[#2BB673]",
            )}
            style={{ width: `${pct}%` }}
          />
        </div>
        <span
          className={cn(
            "w-8 text-right font-bold tabular-nums",
            low && "text-[#E8383D]",
          )}
        >
          {bn(Math.max(0, Math.ceil(leftMs / 1000)))}
        </span>
      </div>

      <Card>
        <CardContent className="flex flex-col gap-4 pt-6">
          <p className="text-lg font-semibold leading-snug">{q.q}</p>
          <div className="flex flex-col gap-2.5">
            {q.o.map((opt, j) => {
              const isCorrect = j === q.correct;
              const isWrongPick = revealed && picked === j && !isCorrect;
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={revealed}
                  onClick={() => answer(j)}
                  className={cn(
                    "flex items-center gap-3 rounded-xl border px-3 py-3 text-left text-sm transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                    !revealed && "hover:border-[#1F6FEB]/60",
                    revealed && isCorrect && "border-[#2BB673] bg-[#2BB673]/15",
                    isWrongPick && "border-[#E8383D] bg-[#E8383D]/15",
                    revealed && !isCorrect && !isWrongPick && "opacity-60",
                  )}
                >
                  <span
                    className={cn(
                      "flex size-7 shrink-0 items-center justify-center rounded-full border text-xs font-semibold",
                      revealed &&
                        isCorrect &&
                        "border-[#2BB673] bg-[#2BB673] text-white",
                      isWrongPick && "border-[#E8383D] bg-[#E8383D] text-white",
                    )}
                  >
                    {revealed && isCorrect ? (
                      <Check className="size-4" />
                    ) : isWrongPick ? (
                      <X className="size-4" />
                    ) : (
                      LETTERS[j]
                    )}
                  </span>
                  {opt}
                </button>
              );
            })}
          </div>
          {picked === -1 && (
            <p role="status" className="text-sm text-[#E8383D]">
              সময় শেষ!
            </p>
          )}
        </CardContent>
      </Card>
    </main>
  );
}

function Rule({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-start gap-2">
      <Check className="mt-0.5 size-4 shrink-0 text-[#2BB673]" />
      {children}
    </p>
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
