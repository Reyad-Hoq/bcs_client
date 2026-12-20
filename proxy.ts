import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function proxy(request: NextRequest) {
  // Better Auth-এর ডিফল্ট সেশন কুকির নাম চেক করুন (প্রোডাকশনে __Secure- প্রিফিক্স থাকে)
  const sessionCookie =
    request.cookies.get("better-auth.session_token") ||
    request.cookies.get("__Secure-better-auth.session_token");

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
