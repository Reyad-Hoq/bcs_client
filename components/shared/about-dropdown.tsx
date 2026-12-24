
"use client";

import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import {
  BookOpen,
  Users,
  Target,
  Mail,
  HelpCircle,
} from "lucide-react";

const aboutLinks = [
  {
    title: "আমাদের পরিচিতি",
    href: "/about",
    icon: Users,
  },
  {
    title: "আমাদের লক্ষ্য",
    href: "/about/mission",
    icon: Target,
  },
  {
    title: "আমাদের কার্যক্রম",
    href: "/about/activities",
    icon: BookOpen,
  },
  {
    title: "সাধারণ জিজ্ঞাসা",
    href: "/faq",
    icon: HelpCircle,
  },
  {
    title: "যোগাযোগ",
    href: "/contact",
    icon: Mail,
  },
];

export default function AboutDropdown() {
  return (
    <Accordion
      type="single"
      collapsible
      className="w-full"
    >
      <AccordionItem
        value="about"
        className="border-b-0"
      >
        <AccordionTrigger className="py-2 text-sm font-medium hover:no-underline">
          আমাদের সম্পর্কে
        </AccordionTrigger>

        <AccordionContent className="pb-2">
          <div className="flex flex-col gap-1">
            {aboutLinks.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  <Icon className="h-4 w-4" />
                  {item.title}
                </Link>
              );
            })}
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
