"use client";
//icons
import {
  BarChart3,
  Home,
  ListChecks,
  LogIn,
  Menu,
  Timer,
  Zap,
  LayoutDashboard as Dashboard,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";
import { authClient } from "@/lib/auth-client";
import { redirect } from "next/navigation";

const links = [
  { href: "/", label: "হোম", icon: Home },
  { href: "/mock", label: "মক টেস্ট", icon: Timer },
  { href: "/rapid-fire", label: "Rapid Fire", icon: Zap },
  { href: "/subjects", label: "বিষয়ভিত্তিক", icon: ListChecks },
  { href: "/results", label: "ফলাফল", icon: BarChart3 },
];

function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="40 24 160 152" className={className} aria-hidden="true">
      <defs>
        <clipPath id="nav-top">
          <circle cx="120" cy="74" r="50" />
        </clipPath>
        <clipPath id="nav-left">
          <circle cx="90" cy="126" r="50" />
        </clipPath>
      </defs>
      <circle cx="120" cy="74" r="50" fill="#1F6FEB" fillOpacity="0.9" />
      <circle cx="90" cy="126" r="50" fill="#2BB673" fillOpacity="0.9" />
      <circle cx="150" cy="126" r="50" fill="#E8383D" fillOpacity="0.9" />
      <g clipPath="url(#nav-top)">
        <g clipPath="url(#nav-left)">
          <circle cx="150" cy="126" r="50" fill="#FFC93C" />
        </g>
      </g>
    </svg>
  );
}

export default function Navbar({ current = "/" }: { current?: string }) {
  const { data: session } = authClient.useSession();
  const loggedIn = !!session?.user;

  const handleSignOut = async () => {
    await authClient.signOut();
    redirect("/");
  };
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/90 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-1.5">
          <LogoMark className="h-10 w-auto shrink-0" />
          <span className="flex flex-col leading-tight">
            <span className="text-xl font-bold tracking-tight">অন্বেষা</span>
            <span className="text-[11px] text-muted-foreground">
              যাচাই কর, প্রস্তুতি নাও
            </span>
          </span>
        </Link>

        {/* Desktop links */}
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {links.map(({ href, label, icon: Icon }) => (
            <Button
              nativeButton={false}
              className="font-noto-sans-bengali text-md"
              key={href}
              variant={current === href ? "secondary" : "ghost"}
              render={
                <Link
                  href={href}
                  aria-current={current === href ? "page" : undefined}
                />
              }
            >
              <Icon />
              {label}
            </Button>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          {loggedIn ? (
            <>
              <Link href="/dashboard" aria-label="ড্যাশবোর্ড">
                <Button variant="default" className="hidden sm:inline-flex">
                  <Dashboard />
                  ড্যাশবোর্ড
                </Button>
              </Link>
              <Button
                onClick={handleSignOut}
                className="rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-600"
              >
                Logout
              </Button>
            </>
          ) : (
            <Link href="/auth/login" aria-label="লগইন পৃষ্ঠা">
              <Button variant="default" className="hidden sm:inline-flex">
                <LogIn />
                লগইন
              </Button>
            </Link>
          )}

          {/* Mobile menu */}
          <Sheet>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="md:hidden"
                  aria-label="মেনু খুলুন"
                />
              }
            >
              <Menu />
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2">
                  <LogoMark className="size-7" />
                  অন্বেষা
                </SheetTitle>
              </SheetHeader>
              <nav aria-label="Mobile" className="flex flex-col gap-1 px-4">
                {links.map(({ href, label, icon: Icon }) => (
                  <SheetClose
                    key={href}
                    render={
                      <Button
                        variant={current === href ? "secondary" : "ghost"}
                        className={cn("justify-start")}
                        render={<Link href={href} />}
                      />
                    }
                  >
                    <Icon />
                    {label}
                  </SheetClose>
                ))}
                <Link href="/auth/login" aria-label="লগইন পৃষ্ঠা">
                  <Button variant="outline" className="mt-3 justify-start">
                    <LogIn />
                    লগইন
                  </Button>
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
