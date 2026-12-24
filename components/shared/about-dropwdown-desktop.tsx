"use client";

import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  BadgeInfo,
  Target,
  BookOpen,
  HelpCircle,
  Mail,
  ChevronDown,
} from "lucide-react";

const aboutLinks = [
  { title: "আমাদের পরিচিতি", href: "/about", icon: BadgeInfo },
  { title: "আমাদের লক্ষ্য", href: "/about/mission", icon: Target },
  { title: "আমাদের কার্যক্রম", href: "/about/activities", icon: BookOpen },
  { title: "সাধারণ জিজ্ঞাসা", href: "/faq", icon: HelpCircle },
  { title: "যোগাযোগ", href: "/contact", icon: Mail },
];

export default function AboutDropdownDesktop() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="inline-flex h-9  font-noto-sans-bengali items-center gap-2 rounded-md px-3 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground outline-none">
        <BadgeInfo className="size-4" />
        আমাদের সম্পর্কে
        <ChevronDown className="size-4 opacity-60" />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="start" sideOffset={8} className="w-52">
        {aboutLinks.map(({ title, href, icon: Icon }) => (
          <DropdownMenuItem key={href} asChild>
            <Link
              href={href}
              className="flex cursor-pointer items-center gap-2"
            >
              <Icon className="size-4" />
              {title}
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
