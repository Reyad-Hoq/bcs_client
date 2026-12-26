"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { LucideIcon } from "lucide-react";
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
  triggerIcon?: LucideIcon;
  items: NavMenuItem[];
  className?: string;
  contentClassName?: string;
}

export function NavMenuDropdown({
  label,
  triggerIcon: TriggerIcon,
  items,
  className,
  contentClassName,
}: NavMenuDropdownProps) {
  const pathname = usePathname();
  const router = useRouter();

  const handleHashClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (!href.startsWith("/#")) return;

    const id = href.slice(2);
    e.preventDefault();

    if (pathname === "/") {
      window.history.replaceState(null, "", href);
      document.getElementById(id)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    } else {
      router.push(href);
    }
  };

  return (
    <NavigationMenu className={cn("font-noto-sans-bengali", className)}>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger className="inline-flex h-9 items-center gap-2 rounded-md px-3 text-sm font-medium">
            {TriggerIcon && <TriggerIcon className="size-4" />}
            {label}
          </NavigationMenuTrigger>

          <NavigationMenuContent>
            <ul
              className={cn("flex w-56 flex-col gap-1 p-2", contentClassName)}
            >
              {items.map(({ title, href, icon: Icon, description }) => (
                <li key={href}>
                  <NavigationMenuLink
                    render={
                      <Link
                        href={href}
                        onClick={(e) => handleHashClick(e, href)}
                        className="flex cursor-pointer items-start gap-2.5 rounded-md px-2.5 py-2 text-sm transition-colors hover:bg-accent"
                      />
                    }
                  >
                    <Icon className="mt-0.5 size-4 shrink-0" />
                    <div className="flex flex-col">
                      <span>{title}</span>
                      {description && (
                        <span className="text-xs text-muted-foreground">
                          {description}
                        </span>
                      )}
                    </div>
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
