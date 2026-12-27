import { BadgeInfo, GraduationCap, ListChecks, Funnel } from "lucide-react";
import { NavMenuDropdown } from "@/components/shared/about-dropwdown-desktop";
import {
  ABOUT_NAV_ITEMS,
  EXAM_NAV_ITEMS,
  SUBJECTS_NAV_ITEMS,
  JOBS_NAV_ITEMS,
} from "@/config/navigation";
import Link from "next/link";

export function DesktopNav() {
  return (
    <div className="flex flex-col md:flex-row md:items-center gap-1 ">
      <NavMenuDropdown
        label="আমাদের সম্পর্কে"
        variant="desktop"
        href="/about"
        triggerIcon={BadgeInfo}
        items={ABOUT_NAV_ITEMS}
      />

      <NavMenuDropdown
        label="পরীক্ষা"
        variant="desktop"
        href="/exams"
        triggerIcon={GraduationCap}
        items={EXAM_NAV_ITEMS}
      />

      <NavMenuDropdown
        label="জব ক্যাটাগরি"
        variant="desktop"
        href="/job-category"
        triggerIcon={Funnel}
        items={JOBS_NAV_ITEMS}
      />

      <NavMenuDropdown
        label="বিষয়ভিত্তিক"
        variant="desktop"
        href="/subjects"
        triggerIcon={ListChecks}
        items={SUBJECTS_NAV_ITEMS}
      />
    </div>
  );
}
export function MobileNav() {
  return (
    <div className="flex flex-col md:flex-row md:items-center gap-1 ">
      <NavMenuDropdown
        label="আমাদের সম্পর্কে"
        variant="desktop"
        triggerIcon={BadgeInfo}
        items={ABOUT_NAV_ITEMS}
      />

      <NavMenuDropdown
        label="পরীক্ষা"
        variant="desktop"
        triggerIcon={GraduationCap}
        items={EXAM_NAV_ITEMS}
      />

      <NavMenuDropdown
        label="জব ক্যাটাগরি"
        variant="desktop"
        triggerIcon={Funnel}
        items={JOBS_NAV_ITEMS}
      />

      <NavMenuDropdown
        label="বিষয়ভিত্তিক"
        variant="desktop"
        triggerIcon={ListChecks}
        items={SUBJECTS_NAV_ITEMS}
      />
    </div>
  );
}
