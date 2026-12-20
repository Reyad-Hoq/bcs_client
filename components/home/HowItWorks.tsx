import {
  BarChart3,
  Target,
  Timer,
  UserPlus,
  UserRoundPlus,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

type Step = {
  n: string;
  title: string;
  body: string;
  icon: LucideIcon;
  color: string; // brand colour for badge, icon and arrow
  free?: boolean;
};

const steps: Step[] = [
  {
    n: "০১",
    title: "সাইন আপ করুন",
    body: "ইউজারনেম, ইমেইল ও মোবাইল নম্বর দিয়ে বিনামূল্যে অ্যাকাউন্ট খুলুন। পরীক্ষা দিতে আগে সাইন আপ করতে হবে।",
    icon: UserPlus,
    color: "#1F6FEB",
  },
  {
    n: "০২",
    title: "লক্ষ্য ঠিক করুন",
    body: "বিসিএস, ব্যাংক, প্রাইমারি, এনটিআরসিএ বা বিজেএস, যে চাকরির পরীক্ষার প্রস্তুতি নিচ্ছেন সেটি বেছে নিন।",
    icon: Target,
    color: "#FF9A1F",
  },
  {
    n: "০৩",
    title: "মক পরীক্ষা দিন",
    body: "টাইমার ও নেগেটিভ মার্কিংসহ পুরো পরীক্ষার মতো মক টেস্ট দিন। আপাতত সব মক পরীক্ষা সম্পূর্ণ ফ্রি।",
    icon: Timer,
    color: "#2BB673",
    free: true,
  },
  {
    n: "০৪",
    title: "ভুল দেখে শুধরে নিন",
    body: "ফলাফলে বিষয়ভিত্তিক স্কোর দেখুন। প্রতিটি প্রশ্নের সঠিক উত্তর ও ব্যাখ্যা পড়ে দুর্বল জায়গা ঠিক করুন।",
    icon: BarChart3,
    color: "#E8383D",
  },
];

/** Dashed curved arrow that sits in the gap between two cards (large screens). */
function Arrow({ color }: { color: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 26"
      fill="none"
      className="absolute -right-[4.5rem] -top-6 z-10 hidden h-6 w-28 lg:block"
      style={{ color }}
    >
      <path
        d="M2 24 C 40 2, 80 2, 112 12"
        stroke="currentColor"
        strokeWidth="2"
        strokeDasharray="5 5"
        strokeLinecap="round"
      />
      <path
        d="M104 5 L113 12 L103 18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HowItWorks() {
  return (
    <section className="border-b bg-muted/30">
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <h2 className="mx-auto max-w-2xl text-balance text-center text-3xl font-extrabold leading-tight tracking-tight md:text-5xl md:leading-[1.2]">
          অন্বেষা আপনার প্রস্তুতিতে{" "}
          <span className="bg-gradient-to-r from-[#FFC93C] via-[#FF9A1F] to-[#E8383D] bg-clip-text text-transparent">
            কীভাবে সাহায্য করবে?
          </span>
        </h2>

        <ol className="mt-16 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li
              key={s.n}
              className="relative flex flex-col items-center gap-3 rounded-3xl border bg-card px-5 pb-8 pt-10 text-center shadow-sm"
            >
              {/* Step number badge */}
              <span
                className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full px-3 py-1 text-xs font-bold text-white shadow-lg"
                style={{
                  backgroundColor: s.color,
                  boxShadow: `0 6px 16px ${s.color}59`,
                }}
              >
                {s.n}
              </span>

              {i < steps.length - 1 && <Arrow color={s.color} />}

              {/* Icon tile */}
              <span
                className="flex size-14 items-center justify-center rounded-2xl border"
                style={{
                  backgroundColor: `${s.color}1f`,
                  borderColor: `${s.color}55`,
                  color: s.color,
                }}
              >
                <s.icon className="size-6" />
              </span>

              <h3 className="flex items-center gap-2 text-base font-bold">
                {s.title}
                {s.free && (
                  <span className="rounded-full bg-[#2BB673]/15 px-2 py-0.5 text-[11px] font-semibold text-[#2BB673]">
                    ফ্রি
                  </span>
                )}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {s.body}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-12 flex flex-col items-center gap-2">
          <Button
            nativeButton={false}
            size="lg"
<<<<<<< HEAD:components/HowItWorks.tsx
            className="h-12 rounded-full bg-linear-to-r from-[#1F6FEB] to-[#2BB673] px-6 text-white hover:opacity-90"
            render={<a href="/signup" />}
=======
            className="h-12 rounded-full bg-gradient-to-r from-[#1F6FEB] to-[#2BB673] px-6 text-white hover:opacity-90"
            render={<a href="/auth/signup" />}
>>>>>>> d0e05fb (subjects bangla english internatinal ict mock mental-ability added):components/home/HowItWorks.tsx
          >
            <UserRoundPlus />
            ফ্রি সাইন আপ করুন
          </Button>
          <p className="text-sm text-muted-foreground">
            সাইন আপ করলেই মক পরীক্ষা দিতে পারবেন।
          </p>
        </div>
      </div>
    </section>
  );
}
