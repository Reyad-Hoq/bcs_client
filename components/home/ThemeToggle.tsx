"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Switch } from "@/components/ui/switch";

import { Button } from "@/components/ui/button";

export function ThemeToggle({
  className,
  label,
}: {
  className?: string;
  label?: string;
}) {
  const { resolvedTheme, setTheme } = useTheme();
  const hasLabel = Boolean(label);

  return (
    <Button
      className={className}
      variant="ghost"
      size={hasLabel ? "default" : "icon"}
      aria-label="দিন/রাতের থিম বদলান"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      {/* Both icons are rendered and swapped with CSS, so there is no hydration mismatch */}

      <Sun className="dark:hidden" />
      <Moon className="hidden dark:block" />
    </Button>
  );
}

/** Day/night switch: sun on the left, moon on the right. Switch on = dark. */
export function ThemeSwitch() {
  const { resolvedTheme, setTheme } = useTheme();

  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);

  const dark = mounted && resolvedTheme === "dark";

  return (
    <div className="flex items-center gap-2 px-3 mb-2">
        <Sun
          className={
            dark ? "size-4 text-muted-foreground" : "size-4 text-[#f5870b]"
          }
          aria-hidden="true"
        />
        <Switch
          checked={dark}
          onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
          aria-label="ডার্ক মোড চালু বা বন্ধ করুন"
        />
        <Moon
          className={
            dark ? "size-4 text-[#e9e9f0]" : "size-4 text-muted-foreground"
          }
          aria-hidden="true"
        />
    </div>
  );
}
