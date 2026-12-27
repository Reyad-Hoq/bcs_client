"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ChevronDown, type LucideIcon } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";

export interface NavMenuItem {
  title: string;
  href: string;
  icon: LucideIcon;
  description?: string;
}

interface NavMenuDropdownProps {
  label: string;
  href?: string; // Desktop-এ click করলে কোথায় যাবে
  triggerIcon?: LucideIcon;
  items: NavMenuItem[];
  className?: string;
  contentClassName?: string;
  variant?: "desktop" | "mobile";
  onNavigate?: () => void;
}

export function NavMenuDropdown({
  label,
  href,
  triggerIcon: TriggerIcon,
  items,
  className,
  contentClassName,
  variant = "desktop",
  onNavigate,
}: NavMenuDropdownProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navigateTo = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetHref: string,
  ) => {
    if (targetHref.startsWith("/#")) {
      const id = targetHref.slice(2);
      e.preventDefault();

      if (pathname === "/") {
        window.history.replaceState(null, "", targetHref);
        document.getElementById(id)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      } else {
        router.push(targetHref);
      }
    }

    setMobileOpen(false);
    onNavigate?.();
  };

  // 📱 MOBILE: লিংকে যাবে না, শুধু accordion খুলবে
  if (variant === "mobile") {
    return (
      <div className={cn("font-noto-sans-bengali w-full", className)}>
        <button
          type="button"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="flex w-full items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium transition-colors hover:bg-accent"
        >
          <span className="flex items-center gap-2">
            {TriggerIcon && <TriggerIcon className="size-4" />}
            {label}
          </span>
          <ChevronDown
            className={cn(
              "size-4 transition-transform duration-200",
              mobileOpen && "rotate-180",
            )}
          />
        </button>

        {mobileOpen && (
          <ul className={cn("mt-1 flex flex-col gap-1 pl-4", contentClassName)}>
            {items.map((item) => {
              const Icon = item.icon;
              return (
                <li key={`${item.href}-${item.title}`}>
                  <Link
                    href={item.href}
                    onClick={(e) => navigateTo(e, item.href)}
                    className="flex items-start gap-2.5 rounded-md px-2.5 py-2 text-sm transition-colors hover:bg-accent"
                  >
                    <Icon className="mt-0.5 size-4 shrink-0" />
                    <div className="flex flex-col">
                      <span>{item.title}</span>
                      {item.description && (
                        <span className="text-xs text-muted-foreground">
                          {item.description}
                        </span>
                      )}
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    );
  }

  // 💻 DESKTOP: hover/dropdown থাকবে, আর trigger click করলে href-এ যাবে
  return (
    <NavigationMenu className={cn("font-noto-sans-bengali", className)}>
      <NavigationMenuList>
        <NavigationMenuItem>
          {href ? (
            <Link
              href={href}
              onClick={(e) => navigateTo(e, href)}
              className="inline-flex h-9 items-center gap-2 rounded-md px-3 text-sm font-medium transition-colors hover:bg-accent"
            >
              {TriggerIcon && <TriggerIcon className="size-4" />}
              {label}
              <ChevronDown className="size-3.5 opacity-70" />
            </Link>
          ) : (
            <NavigationMenuTrigger className="inline-flex h-9 items-center gap-2 rounded-md px-3 text-sm font-medium">
              {TriggerIcon && <TriggerIcon className="size-4" />}
              {label}
            </NavigationMenuTrigger>
          )}

          <NavigationMenuContent>
            <ul
              className={cn("flex w-56 flex-col gap-1 p-2", contentClassName)}
            >
              {items.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={`${item.href}-${item.title}`}>
                    <NavigationMenuLink
                      render={
                        <Link
                          href={item.href}
                          onClick={(e) => navigateTo(e, item.href)}
                          className="flex cursor-pointer items-start gap-2.5 rounded-md px-2.5 py-2 text-sm transition-colors hover:bg-accent"
                        />
                      }
                    >
                      <Icon className="mt-0.5 size-4 shrink-0" />
                      <div className="flex flex-col">
                        <span>{item.title}</span>
                        {item.description && (
                          <span className="text-xs text-muted-foreground">
                            {item.description}
                          </span>
                        )}
                      </div>
                    </NavigationMenuLink>
                  </li>
                );
              })}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}