"use client";
//icons
import {
  Home,
  ListChecks,
  LogIn,
  Menu,
  Timer,
  Zap,
<<<<<<< HEAD:components/Navbar.tsx
  LayoutDashboard as Dashboard,
=======
  User as Profile,
>>>>>>> d0e05fb (subjects bangla english internatinal ict mock mental-ability added):components/home/Navbar.tsx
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
<<<<<<< HEAD:components/Navbar.tsx
import { ThemeToggle } from "@/components/ThemeToggle";
import { authClient } from "@/lib/auth-client";
import { redirect } from "next/navigation";
=======
import { ThemeToggle } from "@/components/home/ThemeToggle";
import { LogoMark } from "@/components/home/Authshell";
import { handleSignOut, useSession } from "@/lib/session/session";
>>>>>>> d0e05fb (subjects bangla english internatinal ict mock mental-ability added):components/home/Navbar.tsx

const links = [
  { href: "/", label: "হোম", icon: Home },
  { href: "/mock", label: "মক টেস্ট", icon: Timer },
  { href: "/rapid-fire", label: "Rapid Fire", icon: Zap },
  { href: "/subjects", label: "বিষয়ভিত্তিক", icon: ListChecks },
];

export default function Navbar({ current = "/" }: { current?: string }) {
<<<<<<< HEAD:components/Navbar.tsx
  const { data: session } = authClient.useSession();
  const loggedIn = !!session?.user;

  const handleSignOut = async () => {
    await authClient.signOut();
    redirect("/");
  };
=======
  const { data: session, isPending, error } = useSession();
  const loggedIn = !!session?.user;

  
>>>>>>> d0e05fb (subjects bangla english internatinal ict mock mental-ability added):components/home/Navbar.tsx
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
        <div className="flex items-center md:gap-2">
          <ThemeToggle />
<<<<<<< HEAD:components/Navbar.tsx
          {loggedIn ? (
            <>
              <Link href="/dashboard" aria-label="ড্যাশবোর্ড">
                <Button variant="default" className="hidden sm:inline-flex">
                  <Dashboard />
                  ড্যাশবোর্ড
=======
          {isPending ? (
            <div className="hidden sm:flex items-center gap-2">
              <div className="h-9 w-24 animate-pulse rounded-md bg-muted" />
              <div className="h-9 w-20 animate-pulse rounded-md bg-muted" />
            </div>
          ) : loggedIn ? (
            <>
              <Link href="/profile" aria-label="প্রোফাইল">
                <Button variant="default" className="hidden sm:inline-flex">
                  <Profile />
                  প্রোফাইল
>>>>>>> d0e05fb (subjects bangla english internatinal ict mock mental-ability added):components/home/Navbar.tsx
                </Button>
              </Link>
              <Button
                onClick={handleSignOut}
<<<<<<< HEAD:components/Navbar.tsx
                className="rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-600"
              >
                Logout
=======
                variant="default"
                className="hidden sm:inline-flex bg-red-500 px-4 py-2 text-white hover:bg-red-600"
              >
                লগ আউট
>>>>>>> d0e05fb (subjects bangla english internatinal ict mock mental-ability added):components/home/Navbar.tsx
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
<<<<<<< HEAD:components/Navbar.tsx

=======
>>>>>>> d0e05fb (subjects bangla english internatinal ict mock mental-ability added):components/home/Navbar.tsx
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
                {loggedIn ? (
                  <>
                    <Link href="/profile" aria-label="প্রোফাইল">
                      <Button variant="ghost">
                        <Profile />
                        প্রোফাইল
                      </Button>
                    </Link>
                    <Button
                      onClick={handleSignOut}
                      variant="default"
                      className="rounded-lg w-28 bg-red-500 px-4 py-2 text-white hover:bg-red-600"
                    >
                      লগ আউট
                    </Button>
                  </>
                ) : (
                  <Link href="/auth/login" aria-label="লগইন পৃষ্ঠা">
                    <Button variant="default">
                      <LogIn />
                      লগইন
                    </Button>
                  </Link>
                )}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
