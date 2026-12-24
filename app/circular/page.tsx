
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  CalendarDays,
  FileText,
  ArrowUpRight,
  Megaphone,
  SlidersHorizontal,
  Pin,
  Clock,
  ChevronRight,
  Bell,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const categories = [
  "সকল বিজ্ঞপ্তি",
  "BCS",
  "সরকারি চাকরি",
  "পরীক্ষার আপডেট",
  "অন্বেষা আপডেট",
];

const circulars = [
  {
    id: 1,
    title: "৪৭তম BCS পরীক্ষার প্রস্তুতি সংক্রান্ত বিজ্ঞপ্তি",
    description:
      "৪৭তম BCS পরীক্ষার্থীদের জন্য অন্বেষার বিশেষ প্রস্তুতি কার্যক্রম ও গুরুত্বপূর্ণ নির্দেশনা প্রকাশ করা হয়েছে।",
    category: "BCS",
    date: "২৪ ডিসেম্বর, ২০২৬",
    priority: "important",
    isNew: true,
    pinned: true,
    readTime: "৩ মিনিট",
  },
  {
    id: 2,
    title: "নতুন মডেল টেস্ট সিরিজ চালু",
    description:
      "BCS প্রস্তুতির জন্য নতুন মডেল টেস্ট সিরিজ চালু হয়েছে। শিক্ষার্থীরা এখন থেকে নিয়মিত পরীক্ষায় অংশ নিতে পারবেন।",
    category: "পরীক্ষার আপডেট",
    date: "২২ ডিসেম্বর, ২০২৬",
    priority: "normal",
    isNew: true,
    pinned: false,
    readTime: "২ মিনিট",
  },
  {
    id: 3,
    title: "সরকারি চাকরির পরীক্ষার প্রস্তুতি নির্দেশনা",
    description:
      "সরকারি চাকরির পরীক্ষায় ভালো ফলাফলের জন্য বিষয়ভিত্তিক প্রস্তুতি ও নিয়মিত অনুশীলনের নির্দেশনা।",
    category: "সরকারি চাকরি",
    date: "২০ ডিসেম্বর, ২০২৬",
    priority: "normal",
    isNew: false,
    pinned: false,
    readTime: "৪ মিনিট",
  },
  {
    id: 4,
    title: "অন্বেষার নতুন ফিচার সম্পর্কে ঘোষণা",
    description:
      "শিক্ষার্থীদের প্রস্তুতি আরও সহজ করতে অন্বেষায় নতুন কিছু সুবিধা যুক্ত করার ঘোষণা দেওয়া হচ্ছে।",
    category: "অন্বেষা আপডেট",
    date: "১৮ ডিসেম্বর, ২০২৬",
    priority: "normal",
    isNew: false,
    pinned: false,
    readTime: "২ মিনিট",
  },
  {
    id: 5,
    title: "BCS বাংলা প্রস্তুতির বিশেষ নির্দেশনা",
    description:
      "বাংলা ভাষা ও সাহিত্য অংশের গুরুত্বপূর্ণ অধ্যায়গুলো নিয়ে প্রস্তুতির একটি সংক্ষিপ্ত নির্দেশিকা।",
    category: "BCS",
    date: "১৫ ডিসেম্বর, ২০২৬",
    priority: "important",
    isNew: false,
    pinned: false,
    readTime: "৫ মিনিট",
  },
  {
    id: 6,
    title: "পরীক্ষার নিয়মাবলি ও নির্দেশনা",
    description:
      "অনলাইন পরীক্ষায় অংশগ্রহণের আগে শিক্ষার্থীদের প্রয়োজনীয় নিয়মাবলি ও নির্দেশনাগুলো পড়ে নেওয়ার অনুরোধ করা হচ্ছে।",
    category: "পরীক্ষার আপডেট",
    date: "১২ ডিসেম্বর, ২০২৬",
    priority: "normal",
    isNew: false,
    pinned: false,
    readTime: "৩ মিনিট",
  },
];

export default function CircularPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] =
    useState("সকল বিজ্ঞপ্তি");
  const [showImportantOnly, setShowImportantOnly] =
    useState(false);

  const filteredCirculars = useMemo(() => {
    return circulars.filter((item) => {
      const matchesSearch =
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.description.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        activeCategory === "সকল বিজ্ঞপ্তি" ||
        item.category === activeCategory;

      const matchesPriority =
        !showImportantOnly || item.priority === "important";

      return matchesSearch && matchesCategory && matchesPriority;
    });
  }, [search, activeCategory, showImportantOnly]);

  const importantCirculars = circulars.filter(
    (item) => item.priority === "important"
  ).length;

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 md:px-6 lg:py-10">

        {/* Header */}
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm font-medium text-primary">
              <Megaphone className="h-4 w-4" />
              <span>ONNWESHA NOTICE BOARD</span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
              বিজ্ঞপ্তি ও সার্কুলার
            </h1>

            <p className="max-w-xl text-sm leading-6 text-muted-foreground md:text-base">
              পরীক্ষার আপডেট, গুরুত্বপূর্ণ ঘোষণা এবং অন্বেষার
              সকল বিজ্ঞপ্তি এক জায়গায়।
            </p>
          </div>

          <Button variant="outline" className="w-fit gap-2">
            <Bell className="h-4 w-4" />
            সকল আপডেট
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card>
            <CardContent className="flex items-center gap-4 p-5">
              <div className="rounded-xl bg-primary/10 p-3 text-primary">
                <FileText className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">
                  মোট বিজ্ঞপ্তি
                </p>
                <h3 className="text-2xl font-bold">
                  {circulars.length}
                </h3>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center gap-4 p-5">
              <div className="rounded-xl bg-amber-500/10 p-3 text-amber-600">
                <Pin className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">
                  গুরুত্বপূর্ণ বিজ্ঞপ্তি
                </p>
                <h3 className="text-2xl font-bold">
                  {importantCirculars}
                </h3>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center gap-4 p-5">
              <div className="rounded-xl bg-emerald-500/10 p-3 text-emerald-600">
                <Bell className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">
                  নতুন বিজ্ঞপ্তি
                </p>
                <h3 className="text-2xl font-bold">
                  {circulars.filter((item) => item.isNew).length}
                </h3>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search & Filters */}
        <Card>
          <CardContent className="space-y-5 p-5">
            <div className="flex flex-col gap-3 md:flex-row">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="বিজ্ঞপ্তির নাম দিয়ে খুঁজুন..."
                  className="h-11 pl-10"
                />
              </div>

              <Button
                variant={showImportantOnly ? "default" : "outline"}
                className="h-11 gap-2"
                onClick={() =>
                  setShowImportantOnly(!showImportantOnly)
                }
              >
                <SlidersHorizontal className="h-4 w-4" />
                গুরুত্বপূর্ণ
              </Button>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  size="sm"
                  variant={
                    activeCategory === category
                      ? "default"
                      : "outline"
                  }
                  onClick={() => setActiveCategory(category)}
                  className="rounded-full"
                >
                  {category}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Circular List */}
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold">
                সকল বিজ্ঞপ্তি
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {filteredCirculars.length} টি বিজ্ঞপ্তি পাওয়া গেছে
              </p>
            </div>
          </div>

          {filteredCirculars.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2">
              {filteredCirculars.map((item) => (
                <Card
                  key={item.id}
                  className="group transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
                >
                  <CardHeader className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="secondary">
                          {item.category}
                        </Badge>

                        {item.isNew && (
                          <Badge className="bg-emerald-600 hover:bg-emerald-600">
                            নতুন
                          </Badge>
                        )}
                      </div>

                      {item.pinned && (
                        <Pin className="h-4 w-4 shrink-0 text-amber-600" />
                      )}
                    </div>

                    <CardTitle className="text-lg leading-7 transition-colors group-hover:text-primary">
                      {item.title}
                    </CardTitle>

                    <CardDescription className="text-sm leading-6">
                      {item.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent>
                    <div className="flex flex-col gap-4 border-t pt-4">
                      <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1.5">
                          <CalendarDays className="h-3.5 w-3.5" />
                          {item.date}
                        </span>

                        <span className="flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5" />
                          {item.readTime} পড়তে
                        </span>
                      </div>

                      <Button
                        variant="ghost"
                        className="w-fit gap-2 p-0 text-primary hover:bg-transparent hover:text-primary"
                        onClick={() =>
                          alert("Circular details page পরে যুক্ত করা হবে।")
                        }
                      >
                        বিস্তারিত পড়ুন
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                <div className="mb-4 rounded-full bg-muted p-4">
                  <FileText className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="font-semibold">
                  কোনো বিজ্ঞপ্তি পাওয়া যায়নি
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  অন্য কোনো শব্দ দিয়ে খুঁজে দেখুন।
                </p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => {
                    setSearch("");
                    setActiveCategory("সকল বিজ্ঞপ্তি");
                    setShowImportantOnly(false);
                  }}
                >
                  ফিল্টার রিসেট করুন
                </Button>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t pt-5 text-xs text-muted-foreground">
          <span>© 2026 Onnwesha</span>
          <span className="flex items-center gap-1">
            Stay updated <ChevronRight className="h-3 w-3" />
          </span>
        </div>
      </div>
    </div>
  );
}
