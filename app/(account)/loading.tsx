// app/(account)/loading.tsx
// Next.js shows this inside the account layout while a page (dashboard, profile, results...)
// is loading. The sidebar stays on screen; only this area shows the skeleton.

import { Skeleton } from "@/components/ui/skeleton";

export default function AccountLoading() {
  return (
    <div
      role="status"
      aria-busy="true"
      className="mx-auto flex max-w-6xl flex-col gap-8"
    >
      <span className="sr-only">লোড হচ্ছে...</span>

      {/* Page title + subtitle */}
      <div className="flex flex-col gap-2">
        <Skeleton className="h-8 w-56" />
        <Skeleton className="h-4 w-80 max-w-full" />
      </div>

      {/* Four summary tiles */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="flex flex-col gap-3 rounded-xl border p-5">
            <Skeleton className="size-10 rounded-xl" />
            <Skeleton className="h-7 w-20" />
            <Skeleton className="h-4 w-28" />
          </div>
        ))}
      </div>

      {/* Two content cards */}
      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <div className="flex flex-col gap-4 rounded-xl border p-5">
          <Skeleton className="h-5 w-40" />
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex flex-col gap-2">
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-2.5 w-full rounded-full" />
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-4 rounded-xl border p-5">
          <Skeleton className="h-5 w-32" />
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-12 w-full rounded-xl" />
          ))}
        </div>
      </div>
    </div>
  );
}
