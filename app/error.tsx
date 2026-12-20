"use client";

import * as React from "react";
import { Home, RotateCw, TriangleAlert } from "lucide-react";

import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    // TODO: send `error` to your logging service here
    console.error(error);
  }, [error]);

  return (
    <main className="relative isolate flex min-h-svh flex-col items-center justify-center gap-6 overflow-hidden bg-background p-4 text-center">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(50%_45%_at_50%_30%,rgba(232,56,61,0.14),transparent)]"
      />

      <span className="flex size-20 items-center justify-center rounded-3xl border border-[#E8383D]/40 bg-[#E8383D]/10 text-[#E8383D]">
        <TriangleAlert className="size-9" />
      </span>

      <div className="flex max-w-md flex-col gap-2">
        <h1 className="text-balance text-3xl font-extrabold tracking-tight md:text-4xl">
          কিছু একটা সমস্যা হয়েছে
        </h1>
        <p className="text-muted-foreground">
          পেজটি লোড করা যায়নি। আবার চেষ্টা করুন। সমস্যা থাকলে কিছুক্ষণ পর ফিরে
          আসুন।
        </p>
        {error.digest && (
          <p className="text-xs text-muted-foreground">
            ত্রুটির কোড: <span className="font-mono">{error.digest}</span>
          </p>
        )}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button
          size="lg"
          className="h-12 rounded-full bg-gradient-to-r from-[#1F6FEB] to-[#2BB673] px-6 text-white hover:opacity-90"
          onClick={() => reset()}
        >
          <RotateCw />
          আবার চেষ্টা করুন
        </Button>
        <Link href="/">
<<<<<<< HEAD
        <Button
          size="lg"
          variant="outline"
          className="h-12 rounded-full px-6"
        >
          <Home />
          হোমে ফিরুন
        </Button>
=======
          <Button
            size="lg"
            variant="outline"
            className="h-12 rounded-full px-6"
          >
            <Home />
            হোমে ফিরুন
          </Button>
>>>>>>> d0e05fb (subjects bangla english internatinal ict mock mental-ability added)
        </Link>
      </div>
    </main>
  );
}
