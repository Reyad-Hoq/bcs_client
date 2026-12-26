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
      <Link href="/about">
        <NavMenuDropdown
          label="আমাদের সম্পর্কে"
          triggerIcon={BadgeInfo}
          items={ABOUT_NAV_ITEMS}
        />
      </Link>
      <Link href="/exam">
        <NavMenuDropdown
          label="পরীক্ষা"
          triggerIcon={GraduationCap}
          items={EXAM_NAV_ITEMS}
        />
      </Link>
      <Link href="/job-category">
        <NavMenuDropdown
          label="জব ক্যাটাগরি"
          triggerIcon={Funnel}
          items={JOBS_NAV_ITEMS}
        />
      </Link>
      <Link href="/subjects">
        <NavMenuDropdown
          label="বিষয়ভিত্তিক"
          triggerIcon={ListChecks}
          items={SUBJECTS_NAV_ITEMS}
        />
      </Link>
    </div>
  );
}
