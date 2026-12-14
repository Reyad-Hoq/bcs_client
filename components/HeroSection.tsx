import { ArrowRight, GraduationCap, Timer, Zap } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const chips = [
  {
    label: "BCS",
    className: "left-[6%] top-[38%]",
    tone: "text-[#E8383D] border-[#E8383D]/40",
    delay: "0s",
  },
  {
    label: "Primary",
    className: "right-[8%] top-[18%]",
    tone: "text-[#1F6FEB] border-[#1F6FEB]/40",
    delay: "1.2s",
  },
  {
    label: "Bank",
    className: "right-[4%] top-[42%]",
    tone: "text-[#2BB673] border-[#2BB673]/40",
    delay: "2.1s",
  },
  {
    label: "NTRCA",
    className: "left-[8%] bottom-[10%]",
    tone: "text-[#1F6FEB] border-[#1F6FEB]/40",
    delay: "0.6s",
  },
  {
    label: "BJS",
    className: "right-[10%] bottom-[14%]",
    tone: "text-[#C98E00] border-[#FFC93C]/60",
    delay: "1.7s",
  },
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b">
      {/* Background glow in the brand colours; works on light and dark */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-background bg-[radial-gradient(60%_50%_at_20%_0%,rgba(31,111,235,0.22),transparent),radial-gradient(50%_45%_at_85%_10%,rgba(232,56,61,0.16),transparent),radial-gradient(45%_40%_at_50%_100%,rgba(43,182,115,0.16),transparent)]"
      />

      {/* Floating exam chips (large screens only) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden lg:block"
      >
        <GraduationCap className="absolute left-[10%] top-[16%] size-14 -rotate-12 text-[#FFC93C] motion-safe:animate-[float_7s_ease-in-out_infinite]" />
        {chips.map((c) => (
          <span
            key={c.label}
            style={{ animationDelay: c.delay }}
            className={cn(
              "absolute rounded-full border bg-background/70 px-3 py-1 text-xs font-semibold shadow-sm backdrop-blur motion-safe:animate-[float_6s_ease-in-out_infinite]",
              c.className,
              c.tone,
            )}
          >
            {c.label}
          </span>
        ))}
      </div>

      <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-4 py-16 text-center md:py-20">
        <span className="font-hind-siliguri inline-flex items-center gap-2 rounded-full border bg-background/70 px-4 py-1.5 text-sm backdrop-blur">
          <span className="size-2 rounded-full bg-[#1F6FEB]" />
          গুছানো প্রস্তুতি, নিশ্চিত প্রিলি
        </span>

        <h1 className="font-hind-siliguri text-balance text-4xl font-extrabold leading-tight tracking-tight md:text-6xl md:leading-[1.75]">
          প্রতিদিন যাচাই করুন,
          <br />
          <span className="inline-block leading-normal bg-linear-to-r from-[#FFC93C] via-[#FF9A1F] to-[#E8383D] bg-clip-text text-transparent">
            নিশ্চিত প্রস্তুতি নিন
          </span>
        </h1>

        <p className="font-noto-sans-bengali max-w-2xl text-balance text-base text-muted-foreground md:text-lg">
          বিসিএস, ব্যাংক, প্রাইমারি, এনটিআরসিএ-সহ সব চাকরির পরীক্ষার জন্য
          টাইমারসহ মক টেস্ট, বিষয়ভিত্তিক MCQ আর Rapid Fire। প্রতিটি প্রশ্নের
          উত্তরের সঙ্গে ব্যাখ্যা।
        </p>

        <div className="font-hind-siliguri mt-2 flex flex-col items-center gap-3 sm:flex-row">
          <Button
            nativeButton={false}
            size="lg"
            className="h-12 rounded-full bg-linear-to-r from-[#1F6FEB] to-[#2BB673] px-6 text-white hover:opacity-90"
            render={<a href="/mock" />}
          >
            <Timer />
            মক টেস্ট শুরু করুন
          </Button>
          <Button
            nativeButton={false}
            size="lg"
            className="h-12 rounded-full bg-linear-to-r from-[#FFC93C] to-[#E8383D] px-6 text-white hover:opacity-90"
            render={<a href="/rapid-fire" />}
          >
            <Zap />
            Rapid Fire
          </Button>
        </div>

        <a
          href="/subjects"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          বিষয়ভিত্তিক পরীক্ষা দেখুন
          <ArrowRight className="size-4" />
        </a>
      </div>
    </section>
  );
}
