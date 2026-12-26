import { Clock, ShieldAlert, Zap } from "lucide-react";
import { Card, CardContent } from "../ui/card";

const RAPID_FIRE_POINTS = [
  {
    title: "সময় ব্যবস্থাপনা",
    desc: "৩৬ সেকেন্ডের মধ্যে প্রশ্ন পড়ে সঠিক সিদ্ধান্ত নেওয়ার রিফ্লেক্স তৈরি।",
    icon: Clock,
  },
  {
    title: "নেগেটিভ মার্কিং কমান",
    desc: "কোন প্রশ্ন ছাড়তে হবে আর কোনটা দাগাতে হবে, তা দ্রুত বুঝে নিন।",
    icon: ShieldAlert,
  },
  {
    title: "দ্রুত রিভিশন",
    desc: "অল্প সময়ে বেশি প্রশ্ন সলভ করে নিজের দুর্বল টপিক খুঁজে বের করুন।",
    icon: Zap,
  },
];

export const RapidFireDes = () => {
  return (
    <div>
      <Card className="w-full overflow-hidden text-left">
        <CardContent className="space-y-4 p-5 sm:p-6">
          {/* অপশন ১: Hero / Lead Subtitle */}
          <div className="rounded-lg border border-primary/20 bg-primary/5 px-4 py-3">
            <p className="text-sm font-medium leading-relaxed text-foreground">
              “প্রিলিতে প্রতি প্রশ্নে সময় মাত্র ৩৬ সেকেন্ড! সময়ের চাপ সামলে
              দ্রুত ও নির্ভুল উত্তর দেওয়ার অভ্যাস গড়ুন।”
            </p>
          </div>

          {/* অপশন ২: ৩টি ছোট পয়েন্ট */}
          <div className="divide-y divide-border">
            {RAPID_FIRE_POINTS.map(({ title, desc, icon: Icon }) => (
              <div
                key={title}
                className="flex items-start gap-3 py-3 first:pt-1 last:pb-0"
              >
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-muted text-primary">
                  <Icon className="h-4 w-4" />
                </div>
                <div className="space-y-0.5">
                  <h3 className="text-sm font-semibold text-foreground">
                    {title}
                  </h3>
                  <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};