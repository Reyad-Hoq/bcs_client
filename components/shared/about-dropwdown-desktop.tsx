"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { BadgeInfo, Target, BookOpen, HelpCircle, Mail } from "lucide-react";

const aboutLinks = [
  { title: "আমাদের পরিচিতি", href: "/about", icon: BadgeInfo },
  { title: "আমাদের লক্ষ্য", href: "/about/mission", icon: Target },
  { title: "আমাদের কার্যক্রম", href: "/about/activities", icon: BookOpen },
  { title: "সাধারণ জিজ্ঞাসা", href: "/faq", icon: HelpCircle },
  { title: "যোগাযোগ", href: "/contact", icon: Mail },
];

export default function AboutDropdownDesktop() {
  const pathname = usePathname();
  const router = useRouter();

  const handleHashClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (!href.startsWith("/#")) return;
    const id = href.slice(2);

    if (pathname === "/") {
      e.preventDefault();
      window.history.replaceState(null, "", href);
      document.getElementById(id)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    } else {
      e.preventDefault();
      router.push(href);
    }
  };

  return (
    <NavigationMenu className="font-noto-sans-bengali">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger className="inline-flex h-9 items-center gap-2 rounded-md px-3 text-sm font-medium">
            <BadgeInfo className="size-4" />
            আমাদের সম্পর্কে
          </NavigationMenuTrigger>

          <NavigationMenuContent>
            <ul className="flex w-52 flex-col gap-1 p-2">
              {aboutLinks.map(({ title, href, icon: Icon }) => (
                <li key={href}>
                  <NavigationMenuLink
                    render={
                      <Link
                        href={href}
                        onClick={(e) => handleHashClick(e, href)}
                        className="flex cursor-pointer items-center gap-2 rounded-md px-2.5 py-2 text-sm hover:bg-accent"
                      />
                    }
                  >
                    <Icon className="size-4" />
                    {title}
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
