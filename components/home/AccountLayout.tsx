"use client";

import * as React from "react";
import Link from "next/link";
import { redirect, usePathname } from "next/navigation";
import {
  BarChart3,
  LayoutDashboard,
  LogOut,
  Menu,
  NotebookPen,
  Settings,
  User,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { LogoMark } from "@/components/home/Authshell";
import { authClient } from "@/lib/auth-client";

const items = [
  { href: "/profile", label: "প্রোফাইল", icon: User },
  { href: "/dashboard", label: "ড্যাশবোর্ড", icon: LayoutDashboard },
  { href: "/results", label: "আমার ফলাফল", icon: BarChart3 },
  { href: "/mistakes", label: "ভুলের খাতা", icon: NotebookPen },
  { href: "/settings", label: "সেটিংস", icon: Settings },
];

function Brand() {
  return (
    <Link href="/" className="flex items-center gap-1.5">
      <LogoMark className="h-8 w-auto shrink-0" />
      <span className="text-lg font-bold tracking-tight">অন্বেষা</span>
    </Link>
  );
}

function SidebarNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="অ্যাকাউন্ট" className="flex flex-1 flex-col gap-1">
      {items.map(({ href, label, icon: Icon }) => {
        // Also highlights nested routes, e.g. /results/123 keeps "আমার ফলাফল" active
        const active = pathname === href || pathname.startsWith(`${href}/`);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
              active
                ? "bg-primary/10 text-foreground"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            <Icon className={cn("size-5", active && "text-[#1F6FEB]")} />
            {label}
          </Link>
        );
      })}
      {/* Plain <a> so your logout route handler runs a full request */}
      <Button
        variant="ghost"
        onClick={() => {
          authClient.signOut();
          redirect("/");
        }}
        className="mt-auto flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[#E8383D] transition-colors hover:bg-[#E8383D]/10"
      >
        <LogOut className="size-5" />
        লগআউট
      </Button>
    </nav>
  );
}

/**
 * Sidebar shell. Put it ONCE in app/(account)/layout.tsx so it stays mounted
 * while only {children} (the page) changes on navigation.
 */
export function AccountLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);

  // Close the mobile sheet after navigating to another page
  React.useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <div className="flex min-h-svh">
      {/* Desktop sidebar: fixed width, pinned to the left edge so it never shifts */}
      <aside className="sticky top-0 hidden h-svh w-64 min-w-64 shrink-0 flex-col gap-6 border-r p-5 lg:flex">
        <Brand />
        <SidebarNav />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile top bar */}
        <div className="sticky top-0 z-40 flex h-14 items-center justify-between border-b bg-background/80 px-4 backdrop-blur lg:hidden">
          <Brand />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <Button variant="ghost" size="icon" aria-label="মেনু খুলুন" />
              }
            >
              <Menu />
            </SheetTrigger>
            <SheetContent side="left" className="w-72">
              <SheetHeader>
                <SheetTitle>মেনু</SheetTitle>
              </SheetHeader>
              <div className="flex flex-1 flex-col px-4 pb-6">
                <SidebarNav />
              </div>
            </SheetContent>
          </Sheet>
        </div>

        <main className="flex-1 p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}
