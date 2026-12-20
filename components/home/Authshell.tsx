import * as React from "react";
import Link from "next/link";
export function LogoMark({ className }: { className?: string }) {
  const id = React.useId();
  const topClipId = `auth-top-${id}`;
  const leftClipId = `auth-left-${id}`;
  return (
    <svg viewBox="40 24 160 152" className={className} aria-hidden="true">
      <defs>
        <clipPath id={topClipId}>
          <circle cx="120" cy="74" r="50" />
        </clipPath>
        <clipPath id={leftClipId}>
          <circle cx="90" cy="126" r="50" />
        </clipPath>
      </defs>
      <circle cx="120" cy="74" r="50" fill="#1F6FEB" fillOpacity="0.9" />
      <circle cx="90" cy="126" r="50" fill="#2BB673" fillOpacity="0.9" />
      <circle cx="150" cy="126" r="50" fill="#E8383E" fillOpacity="0.9" />
      <g clipPath={`url(#${topClipId})`}>
        <g clipPath={`url(#${leftClipId})`}>
          <circle cx="150" cy="126" r="50" fill="#FFC93C" />
        </g>
      </g>
    </svg>
  );
}

/** Shared centered layout for login and sign up pages. */
export function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-6 bg-muted/40 p-4">
      <Link href="/" className="flex items-center gap-1.5">
        <LogoMark className="h-11 w-auto shrink-0" />
        <span className="flex flex-col leading-tight">
          <span className="text-2xl font-bold tracking-tight">অন্বেষা</span>
          <span className="text-xs text-muted-foreground">
            যাচাই কর, প্রস্তুতি নাও
          </span>
        </span>
      </Link>
      <div className="w-full max-w-sm">{children}</div>
    </main>
  );
}
