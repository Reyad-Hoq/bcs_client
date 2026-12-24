"use client";
//icons
import {
  ListChecks,
  LogIn,
  Menu,
  Timer,
  Zap,
  User as Profile,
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
import { ThemeSwitch, ThemeToggle } from "@/components/home/ThemeToggle";
import { authClient } from "@/lib/auth-client";
import { redirect } from "next/navigation";
import { LogoMark } from "./Authshell";
import { toast } from "sonner";
import { capitalizeFirst } from "@/lib/capitalize";
import AboutDropdown from "../shared/about-dropdown";
import AboutDropdownDesktop from "../shared/about-dropwdown-desktop";

const links = [
  { href: "/mock", label: "মক টেস্ট", icon: Timer },
  { href: "/rapid-fire", label: "Rapid Fire", icon: Zap },
  { href: "/subjects", label: "বিষয়ভিত্তিক", icon: ListChecks },
];

export default function Navbar({ current = "/" }: { current?: string }) {
  const { data: session } = authClient.useSession();
  const loggedIn = !!session?.user;
  const name = session?.user?.name || "User";

  const handleSignOut = async () => {
    await authClient.signOut();
    toast.info("আপনি সাইন আউট করেছেন");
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
          <div>
            <AboutDropdownDesktop />
          </div>
          {links.map(({ href, label, icon: Icon }) => (
            <Button
              nativeButton={false}
              className="font-noto-sans-bengali text-sm"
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
          <ThemeToggle className="hidden sm:inline-flex" />
          {loggedIn ? (
            <>
              <Link href="/profile" aria-label="প্রোফাইল">
                <Button variant="default" className="hidden sm:inline-flex">
                  <Profile />
                  {capitalizeFirst(name)}
                </Button>
              </Link>
              <Link href="/profile" aria-label="প্রোফাইল">
                <Button variant="default" className="sm:hidden inline-flex">
                  <Profile className="bg-red" />
                </Button>
              </Link>
              <Button
                onClick={handleSignOut}
                className="hidden sm:inline-flex rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-600"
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
                <div>
                  <AboutDropdown />
                </div>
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
                        {capitalizeFirst(name)}
                      </Button>
                    </Link>
                    <ThemeSwitch />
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
