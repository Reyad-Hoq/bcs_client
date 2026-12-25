"use client";

import * as React from "react";
import { Check, Clock, PenLine, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Edit the demo details here
const DEMO = {
  questions: 20,
  minutes: 15,
  href: "/mock-test",
};

// Sample question shown in the preview card. Click an option to see the answer.
const SAMPLE = {
  subject: "বাংলাদেশ বিষয়াবলি",
  question: "বাংলাদেশের একমাত্র প্রবাল দ্বীপ কোনটি?",
  options: ["সোনাদিয়া", "সেন্ট মার্টিন", "হাতিয়া", "মহেশখালী"],
  correct: 1,
};
const LETTERS = ["ক", "খ", "গ", "ঘ"];

export function DemoExam() {
  const [picked, setPicked] = React.useState<number | null>(null);

  return (
    <section className="relative isolate overflow-hidden border-b">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-background [background-image:radial-gradient(55%_60%_at_15%_20%,rgba(31,111,235,0.2),transparent),radial-gradient(40%_50%_at_95%_90%,rgba(242,92,5,0.16),transparent)]"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 md:py-24 lg:grid-cols-2">
        {/* Left: copy, stats, button */}
        <div className="flex flex-col items-start gap-6">
          <h2 className="font-hind-siliguri text-balance text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
            <span className="bg-linear-to-r from-[#FFC93C] via-[#FF9C1F] to-[#E25C05] bg-clip-text text-transparent">
              নিজের প্রস্তুতি যাচাই করুন
            </span>{" "}
            <br />
            ফ্রি ডেমো এক্সামে{" "}
          </h2>
          <p className="max-w-md text-muted-foreground">
            ডেমো পরীক্ষা দিয়ে নিজের প্রস্তুতি যাচাই করুন। পরীক্ষা শেষে জানুন
            কোন বিষয়ে আপনি এগিয়ে আছেন, আর কোথায় আরও প্রস্তুতি দরকার।
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <dl className="flex items-center divide-x rounded-2xl border bg-card px-2 py-3 shadow-sm">
              <div className="flex flex-col items-center px-5">
                <dd className="text-2xl font-extrabold tabular-nums">
                  {DEMO.questions.toLocaleString("bn-BD")}টি
                </dd>
                <dt className="text-xs text-muted-foreground">প্রশ্ন</dt>
              </div>
              <div className="flex flex-col items-center px-5">
                <dd className="text-2xl font-extrabold tabular-nums">
                  {DEMO.minutes.toLocaleString("bn-BD")}
                </dd>
                <dt className="text-xs text-muted-foreground">মিনিট</dt>
              </div>
            </dl>

            <Button
              nativeButton={false}
              size="lg"
              className="h-12 rounded-full bg-linear-to-r from-[#1F6FEB] to-[#4F46E5] px-6 text-white shadow-lg shadow-[#1F6FEB]/30 hover:opacity-90"
              render={<a href={DEMO.href} />}
            >
              <PenLine />
              ফ্রি ডেমো এক্সাম দিন
            </Button>
          </div>
        </div>

        {/* Right: sample exam card */}
        <div className="mx-auto w-full max-w-md rounded-3xl border bg-card/80 p-5 shadow-xl backdrop-blur">
          <div className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-1.5 font-bold tabular-nums text-[#C46A00] dark:text-[#FFC93C]">
              <Clock className="size-4" />
              {DEMO.minutes.toLocaleString("bn-BD")}:০০
            </span>
            <span className="text-xs text-muted-foreground tabular-nums">
              প্রশ্ন ০২ / {DEMO.questions.toLocaleString("bn-BD")}
            </span>
          </div>

          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted">
            <div className="h-full w-[10%] rounded-full bg-gradient-to-r from-[#FFC93C] to-[#E8383D]" />
          </div>

          <span className="mt-5 inline-block rounded-full border border-[#FFC93C]/50 bg-[#FFC93C]/15 px-3 py-1 text-xs font-semibold text-[#8A5A00] dark:text-[#FFC93C]">
            {SAMPLE.subject}
          </span>
          <p className="mt-3 font-bold leading-snug">{SAMPLE.question}</p>

          <div
            className="mt-4 flex flex-col gap-2.5"
            role="group"
            aria-label="উত্তর বেছে নিন"
          >
            {SAMPLE.options.map((opt, i) => {
              const answered = picked !== null;
              const isCorrect = i === SAMPLE.correct;
              const isWrongPick = answered && picked === i && !isCorrect;
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={answered}
                  onClick={() => setPicked(i)}
                  className={cn(
                    "flex items-center gap-3 rounded-xl border px-3 py-2.5 text-left text-sm transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                    !answered && "hover:border-[#1F6FEB] hover:bg-[#1F6FEB]/5",
                    answered && isCorrect && "border-[#2BB673] bg-[#2BB673]/15",
                    isWrongPick && "border-[#E8383D] bg-[#E8383D]/15",
                    answered && !isCorrect && !isWrongPick && "opacity-60",
                  )}
                >
                  <span
                    className={cn(
                      "flex size-7 shrink-0 items-center justify-center rounded-full border text-xs font-semibold",
                      answered &&
                        isCorrect &&
                        "border-[#2BB673] bg-[#2BB673] text-white",
                      isWrongPick && "border-[#E8383D] bg-[#E8383D] text-white",
                    )}
                  >
                    {answered && isCorrect ? (
                      <Check className="size-4" />
                    ) : isWrongPick ? (
                      <X className="size-4" />
                    ) : (
                      LETTERS[i]
                    )}
                  </span>
                  {opt}
                </button>
              );
            })}
          </div>

          {picked !== null && (
            <p role="status" className="mt-3 text-sm text-muted-foreground">
              {picked === SAMPLE.correct
                ? "সঠিক উত্তর!"
                : `ভুল উত্তর। সঠিক উত্তর: ${SAMPLE.options[SAMPLE.correct]}`}{" "}
              <button
                type="button"
                className="font-medium text-foreground underline underline-offset-4"
                onClick={() => setPicked(null)}
              >
                আবার চেষ্টা করুন
              </button>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
