import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

export async function proxy(request: NextRequest) {
  // Better Auth-এর ডিফল্ট সেশন কুকির নাম চেক করুন (প্রোডাকশনে __Secure- প্রিফিক্স থাকে)
  const sessionCookie = getSessionCookie(request);
  // সেশন না থাকলে হোম বা লগইন পেজে রিডাইরেক্ট করুন
  if (!sessionCookie) {
    return NextResponse.redirect(new URL("/auth/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/profile/:path*",
    "/dashboard/:path*",
    "/results/:path*",
    "/mistakes/:path*",
    "/settings/:path*",
  ],
};
