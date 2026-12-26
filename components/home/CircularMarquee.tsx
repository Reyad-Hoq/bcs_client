import { Megaphone } from "lucide-react";
import Link from "next/link";

export type Circular = {
  title: string;
  href?: string;
  date?: string; // e.g. "০২ ডিসেম্বর"
};

/**
 * Add, remove or edit circulars here. Each one becomes an item in the scrolling bar.
 * `href` is optional; without it the item is plain text.
 */
export const circulars: Circular[] = [
  {
    title: "৫৩তম বিসিএস প্রিলিমিনারি প্রস্তুতির মক টেস্ট চালু হয়েছে",
    href: "/mock",
    date: "০২ ডিসেম্বর",
  },
  {
    title: "নতুন: Rapid Fire মোডে ১৫ সেকেন্ডে এক প্রশ্ন",
    href: "/rapid-fire",
    date: "০১ ডিসেম্বর",
  },
  {
    title: "আগামী ২০২৭ সালে অন্বেষা চালু হচ্ছে, চোখ রাখুন সাইটে",
    date: "১০ জানুয়ারী, ২০২৭",
  },
];

export function CircularMarquee({ items = circulars }: { items?: Circular[] }) {
  if (!items.length) return null;

  // The list is rendered twice so the loop has no gap. The second copy is hidden from screen readers.
  const row = (hidden: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-10 pr-10 motion-safe:animate-[marquee_40s_linear_infinite] group-hover:paused"
    >
      {items.map((c, i) => {
        const content = (
          <>
            {c.date && (
              <span className="rounded-full bg-[#E8383D]/15 px-2 py-0.5 text-md font-bold text-[#E8383D] font-noto-sans-bengali">
                {c.date}
              </span>
            )}
            <span className="font-heading text-md">{c.title}</span>
          </>
        );
        return (
          <li
            key={`${hidden}-${i}`}
            className="flex items-center gap-2 whitespace-nowrap text-sm"
          >
            {c.href ? (
              <a
                href={c.href}
                tabIndex={hidden ? -1 : undefined}
                className="flex items-center gap-2 hover:underline"
              >
                {content}
              </a>
            ) : (
              content
            )}
          </li>
        );
      })}
    </ul>
  );

  return (
    <div
      role="region"
      aria-label="সার্কুলার ও নোটিশ"
      className="group flex items-center overflow-hidden border-t bg-background/70 backdrop-blur"
    >
      <Link href="/circular">
        <span className="z-10 flex shrink-0 items-center gap-1.5 bg-[#E8383D] px-4 py-3 text-sm font-medium text-white hover:scale-105">
          <Megaphone className="size-4" />
          জব বিজ্ঞপ্তি
        </span>
      </Link>
      <div className="flex min-w-0 flex-1 overflow-hidden px-4 motion-reduce:overflow-x-auto">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
