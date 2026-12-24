"use client";

import * as React from "react";
import {
  Bell,
  Globe,
  Laptop,
  Moon,
  Palette,
  ShieldCheck,
  SlidersHorizontal,
  Sun,
} from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { useSettings } from "@/hooks/use-settings";
import type { UserSettings } from "@/hooks/use-settings";
import { cn } from "@/lib/utils";
import { SecuritySection } from "@/components/settings/SecuritySection";
import {
  SaveIndicator,
  Segmented,
  SettingRow,
  SettingsSection,
} from "@/components/settings/settings-ui";

const TABS = [
  { id: "practice", label: "Practice", icon: SlidersHorizontal },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: ShieldCheck },
] as const;
type TabId = (typeof TABS)[number]["id"];

type SectionProps = {
  s: UserSettings;
  update: (p: Partial<UserSettings>) => void;
};

/* ---------------------------------------------------------------- 1. Practice */

function PracticeSection({ s, update }: SectionProps) {
  return (
    <SettingsSection
      id="practice"
      title="Exam & practice"
      description="How questions and practice sessions behave."
      icon={SlidersHorizontal}
    >
      <SettingRow
        id="language"
        label="Question & interface language"
        description="Used for questions and explanations."
      >
        <Segmented
          labelledBy="language-label"
          value={s.language}
          onChange={(language) => update({ language })}
          options={[
            { value: "bn", label: "বাংলা", icon: Globe },
            { value: "en", label: "English", icon: Globe },
          ]}
        />
      </SettingRow>
      <SettingRow
        id="negative"
        label="Negative marking (−0.5)"
        description="Deduct 0.5 for each wrong answer in practice mode, like the real exam."
      >
        <Switch
          id="negative"
          checked={s.negativeMarking}
          onCheckedChange={(negativeMarking) => update({ negativeMarking })}
          aria-labelledby="negative-label"
          aria-describedby="negative-desc"
        />
      </SettingRow>
      <SettingRow
        id="timer"
        label="Show exam timer"
        description="Hide it if the countdown makes you anxious."
      >
        <Switch
          id="timer"
          checked={s.showTimer}
          onCheckedChange={(showTimer) => update({ showTimer })}
          aria-labelledby="timer-label"
          aria-describedby="timer-desc"
        />
      </SettingRow>
      <SettingRow
        id="autosave"
        label="Auto-save answers"
        description="Save your answers as you go so you can resume if you get disconnected."
      >
        <Switch
          id="autosave"
          checked={s.autoSave}
          onCheckedChange={(autoSave) => update({ autoSave })}
          aria-labelledby="autosave-label"
          aria-describedby="autosave-desc"
        />
      </SettingRow>
    </SettingsSection>
  );
}

/* ---------------------------------------------------------------- 2. Appearance */

function AppearanceSection({ s, update }: SectionProps) {
  const { setTheme } = useTheme();
  return (
    <SettingsSection
      id="appearance"
      title="Appearance"
      description="Theme and reading size."
      icon={Palette}
    >
      <SettingRow
        id="theme"
        label="Theme"
        description="System follows your device setting."
      >
        <Segmented
          labelledBy="theme-label"
          value={s.theme}
          onChange={(theme) => {
            setTheme(theme); // apply now
            update({ theme }); // and remember it on your account
          }}
          options={[
            { value: "dark", label: "Dark", icon: Moon },
            { value: "light", label: "Light", icon: Sun },
            { value: "system", label: "System", icon: Laptop },
          ]}
        />
      </SettingRow>
      <SettingRow
        id="font"
        label="Question font size"
        description="Applies to question text during exams."
      >
        <Segmented
          labelledBy="font-label"
          value={s.questionFontSize}
          onChange={(questionFontSize) => update({ questionFontSize })}
          options={[
            { value: "sm", label: "Small" },
            { value: "md", label: "Medium" },
            { value: "lg", label: "Large" },
          ]}
        />
      </SettingRow>
      <p
        className={cn(
          "pt-4 text-muted-foreground",
          s.questionFontSize === "sm" && "text-sm",
          s.questionFontSize === "md" && "text-base",
          s.questionFontSize === "lg" && "text-xl",
        )}
      >
        Preview: বাংলাদেশের একমাত্র প্রবাল দ্বীপ কোনটি?
      </p>
    </SettingsSection>
  );
}

/* ---------------------------------------------------------------- 3. Notifications */

function NotificationsSection({ s, update }: SectionProps) {
  const [pushNote, setPushNote] = React.useState("");
  const r = s.mockReminders;

  async function setPush(push: boolean) {
    setPushNote("");
    if (
      push &&
      typeof Notification !== "undefined" &&
      Notification.permission !== "granted"
    ) {
      const result = await Notification.requestPermission();
      if (result !== "granted") {
        setPushNote(
          "Allow notifications for this site in your browser settings to turn on push reminders.",
        );
        return;
      }
    }
    update({ mockReminders: { ...r, push } });
  }

  return (
    <SettingsSection
      id="notifications"
      title="Notifications"
      description="Choose what we remind you about."
      icon={Bell}
    >
      <SettingRow
        id="mock-reminders"
        label="Live mock test reminders"
        description="Get a reminder before a live mock test starts."
      >
        <Switch
          id="mock-reminders"
          checked={r.enabled}
          onCheckedChange={(enabled) =>
            update({ mockReminders: { ...r, enabled } })
          }
          aria-labelledby="mock-reminders-label"
          aria-describedby="mock-reminders-desc"
        />
      </SettingRow>
      <SettingRow
        id="mock-email"
        label="By email"
        description="Sent to your account email."
      >
        <Switch
          id="mock-email"
          checked={r.email}
          disabled={!r.enabled}
          onCheckedChange={(email) =>
            update({ mockReminders: { ...r, email } })
          }
          aria-labelledby="mock-email-label"
          aria-describedby="mock-email-desc"
        />
      </SettingRow>
      <SettingRow
        id="mock-push"
        label="Push notification"
        description="Shown on this device by your browser."
      >
        <Switch
          id="mock-push"
          checked={r.push}
          disabled={!r.enabled}
          onCheckedChange={setPush}
          aria-labelledby="mock-push-label"
          aria-describedby="mock-push-desc"
        />
      </SettingRow>
      {pushNote && (
        <p role="alert" className="pt-3 text-sm text-amber-500">
          {pushNote}
        </p>
      )}
      <SettingRow
        id="streak"
        label="Daily streak & practice reminder"
        description="A nudge each day so you keep your streak going."
      >
        <Switch
          id="streak"
          checked={s.streakReminder}
          onCheckedChange={(streakReminder) => update({ streakReminder })}
          aria-labelledby="streak-label"
          aria-describedby="streak-desc"
        />
      </SettingRow>
    </SettingsSection>
  );
}

/* ---------------------------------------------------------------- Page */

export default function SettingsPage() {
  const { settings, loadState, saveState, error, update, reload } =
    useSettings();
  const { setTheme } = useTheme();
  const [tab, setTab] = React.useState<TabId>("practice");
  const tabRefs = React.useRef<Record<string, HTMLButtonElement | null>>({});

  // Apply the saved theme and question font size once the settings arrive
  const applied = React.useRef(false);
  React.useEffect(() => {
    if (loadState === "ready" && !applied.current) {
      applied.current = true;
      setTheme(settings.theme);
    }
  }, [loadState, settings.theme, setTheme]);
  React.useEffect(() => {
    document.documentElement.dataset.questionFont = settings.questionFontSize;
  }, [settings.questionFontSize]);

  // Arrow keys move between tabs (desktop tab list)
  function onTabKey(e: React.KeyboardEvent) {
    const i = TABS.findIndex((t) => t.id === tab);
    const next =
      e.key === "ArrowRight"
        ? (i + 1) % TABS.length
        : e.key === "ArrowLeft"
          ? (i - 1 + TABS.length) % TABS.length
          : -1;
    if (next < 0) return;
    e.preventDefault();
    setTab(TABS[next].id);
    tabRefs.current[TABS[next].id]?.focus();
  }

  // Below md every section is stacked; from md up only the chosen tab shows
  const panel = (id: TabId) => cn("scroll-mt-20", tab !== id && "md:hidden");

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight md:text-3xl">
            Settings
          </h1>
          <p className="text-muted-foreground">
            Manage how you practise, how the app looks, and how your account is
            protected.
          </p>
        </div>
        <SaveIndicator state={saveState} error={error} />
      </header>

      {/* Desktop tabs */}
      <div
        role="tablist"
        aria-label="Settings sections"
        onKeyDown={onTabKey}
        className="hidden gap-1 border-b md:flex"
      >
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            ref={(el) => {
              tabRefs.current[id] = el;
            }}
            role="tab"
            id={`tab-${id}`}
            type="button"
            aria-selected={tab === id}
            aria-controls={`panel-${id}`}
            tabIndex={tab === id ? 0 : -1}
            onClick={() => setTab(id)}
            className={cn(
              "-mb-px flex items-center gap-2 border-b-2 px-4 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
              tab === id
                ? "border-primary text-foreground"
                : "border-transparent text-muted-foreground hover:text-foreground",
            )}
          >
            <Icon className="size-4" aria-hidden="true" />
            {label}
          </button>
        ))}
      </div>

      {loadState === "loading" && (
        <div role="status" aria-busy="true" className="flex flex-col gap-4">
          <span className="sr-only">Loading settings…</span>
          <Skeleton className="h-64 w-full rounded-xl" />
          <Skeleton className="h-48 w-full rounded-xl" />
        </div>
      )}

      {loadState === "error" && (
        <div
          role="alert"
          className="flex flex-col items-start gap-3 rounded-xl border border-red-500/40 p-5"
        >
          <p className="font-medium text-red-500">
            Couldn't load your settings
          </p>
          <p className="text-sm text-muted-foreground">{error}</p>
          <Button variant="outline" onClick={reload}>
            Try again
          </Button>
        </div>
      )}

      {loadState === "ready" && (
        <div className="flex flex-col gap-6">
          <div
            role="tabpanel"
            id="panel-practice"
            aria-labelledby="tab-practice"
            className={panel("practice")}
          >
            <PracticeSection s={settings} update={update} />
          </div>
          <div
            role="tabpanel"
            id="panel-appearance"
            aria-labelledby="tab-appearance"
            className={panel("appearance")}
          >
            <AppearanceSection s={settings} update={update} />
          </div>
          <div
            role="tabpanel"
            id="panel-notifications"
            aria-labelledby="tab-notifications"
            className={panel("notifications")}
          >
            <NotificationsSection s={settings} update={update} />
          </div>
          <div
            role="tabpanel"
            id="panel-security"
            aria-labelledby="tab-security"
            className={panel("security")}
          >
            <SecuritySection />
          </div>
        </div>
      )}
    </div>
  );
}
