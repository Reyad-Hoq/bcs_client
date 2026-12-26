import {
  BadgeInfo,
  Target,
  BookOpen,
  HelpCircle,
  Mail,
  ClipboardCheck,
  Zap,
  Layers,
  Timer,
  Brain,
  Calculator,
  Cpu,
  FlaskConical,
  Globe2,
  Landmark,
  Languages,
  Leaf,
  Scale,
  Search,
  GraduationCap,
  Briefcase,
  Stethoscope,
  Building2,
} from "lucide-react";
import type { NavMenuItem } from "@/components/shared/about-dropwdown-desktop";

export const ABOUT_NAV_ITEMS: NavMenuItem[] = [
  { title: "আমাদের পরিচিতি", href: "/about", icon: BadgeInfo },
  { title: "আমাদের লক্ষ্য", href: "/about/mission", icon: Target },
  { title: "আমাদের কার্যক্রম", href: "/about/activities", icon: BookOpen },
  { title: "সাধারণ জিজ্ঞাসা", href: "/faq", icon: HelpCircle },
  { title: "যোগাযোগ", href: "/contact", icon: Mail },
];

export const EXAM_NAV_ITEMS: NavMenuItem[] = [
  { title: "MCQ মক টেস্ট", href: "/mock-test", icon: ClipboardCheck },
  { title: "Rapid Fire", href: "/rapid-fire", icon: Zap },
  { title: "বিষয়ভিত্তিক পরীক্ষা", href: "/subjects", icon: Layers },
];
export const JOBS_NAV_ITEMS: NavMenuItem[] = [
  { title: "BCS", href: "/jobs/bcs", icon: Landmark },
  { title: "Bank", href: "/jobs/bank", icon: Building2 },
  { title: "NTRCA", href: "/jobs/ntrca", icon: GraduationCap },
  { title: "Primary", href: "/jobs/primary", icon: BookOpen },
  { title: "Grade 9-20", href: "/jobs/grade-9-20", icon: Briefcase },
  { title: "BJS", href: "/jobs/bjs", icon: Scale },
  { title: "Nursing", href: "/jobs/nursing", icon: Stethoscope },
];

export const SUBJECTS_NAV_ITEMS: NavMenuItem[] = [
  {
    title: "বাংলা ভাষা ও সাহিত্য",
    href: "/subjects/bangla",
    icon: BookOpen,
  },
  {
    title: "English Language & Literature",
    href: "/subjects/english",
    icon: Languages,
  },
  { title: "বাংলাদেশ বিষয়াবলি", href: "/subjects/bangladesh", icon: Landmark },
  {
    title: "আন্তর্জাতিক বিষয়াবলি",
    href: "/subjects/international",
    icon: Globe2,
  },
  {
    title: "ভূগোল, পরিবেশ ও দুর্যোগ ব্যবস্থাপনা",
    href: "/subjects/geography",
    icon: Leaf,
  },
  { title: "সাধারণ বিজ্ঞান", href: "/subjects/science", icon: FlaskConical },
  {
    title: "কম্পিউটার ও তথ্যপ্রযুক্তি",
    href: "/subjects/ict",
    icon: Cpu,
  },
  { title: "গাণিতিক যুক্তি", href: "/subjects/math", icon: Calculator },
  { title: "মানসিক দক্ষতা", href: "/subjects/mental-ability", icon: Brain },
  {
    title: "নৈতিকতা, মূল্যবোধ ও সুশাসন",
    href: "/subjects/ethics",
    icon: Scale,
  },
];
