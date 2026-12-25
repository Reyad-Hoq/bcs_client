import { BadgeInfo, GraduationCap, ListChecks,Funnel } from "lucide-react";
import { NavMenuDropdown } from "@/components/shared/about-dropwdown-desktop";
import {
  ABOUT_NAV_ITEMS,
  EXAM_NAV_ITEMS,
  SUBJECTS_NAV_ITEMS,
  JOBS_NAV_ITEMS,
} from "@/config/navigation";

export function DesktopNav() {
  return (
    <div className="flex items-center gap-1">
      <NavMenuDropdown
        label="আমাদের সম্পর্কে"
        triggerIcon={BadgeInfo}
        items={ABOUT_NAV_ITEMS}
      />
      <NavMenuDropdown
        label="পরীক্ষা"
        triggerIcon={GraduationCap}
        items={EXAM_NAV_ITEMS}
      />
      <NavMenuDropdown
        label="জব ক্যাটাগরি"
        triggerIcon={Funnel}
        items={JOBS_NAV_ITEMS}
      />
      <NavMenuDropdown
        label="বিষয়ভিত্তিক"
        triggerIcon={ListChecks}
        items={SUBJECTS_NAV_ITEMS}
      />
    </div>
  );
}
