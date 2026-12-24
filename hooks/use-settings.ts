"use client";

import * as React from "react";

import { api } from "@/lib/api";

export type UserSettings = {
  language: "bn" | "en";
  negativeMarking: boolean; // practice mode: -0.5 per wrong answer
  showTimer: boolean;
  autoSave: boolean; // save answers while practising
  theme: "dark" | "light" | "system";
  questionFontSize: "sm" | "md" | "lg";
  mockReminders: { enabled: boolean; email: boolean; push: boolean };
  streakReminder: boolean;
};

export const DEFAULT_SETTINGS: UserSettings = {
  language: "bn",
  negativeMarking: true,
  showTimer: true,
  autoSave: true,
  theme: "dark",
  questionFontSize: "md",
  mockReminders: { enabled: true, email: true, push: false },
  streakReminder: true,
};

export type LoadState = "loading" | "ready" | "error";
export type SaveState = "idle" | "saving" | "saved" | "error";

const message = (e: unknown) =>
  e instanceof Error ? e.message : "Something went wrong. Please try again.";

/**
 * Loads the user's settings and saves changes optimistically:
 * the UI updates at once, the PATCH is sent in order, and if it fails
 * only the fields that change touched are rolled back.
 */
export function useSettings() {
  const [settings, setSettings] =
    React.useState<UserSettings>(DEFAULT_SETTINGS);
  const [loadState, setLoadState] = React.useState<LoadState>("loading");
  const [saveState, setSaveState] = React.useState<SaveState>("idle");
  const [error, setError] = React.useState("");

  const current = React.useRef(settings);
  current.current = settings;
  const queue = React.useRef<Promise<void>>(Promise.resolve());
  const pending = React.useRef(0);
  const failed = React.useRef(false);
  const timer = React.useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );

  const load = React.useCallback(async () => {
    setLoadState("loading");
    setError("");
    try {
      const data = await api<Partial<UserSettings>>("/api/me/settings");
      setSettings({ ...DEFAULT_SETTINGS, ...data });
      setLoadState("ready");
    } catch (e) {
      setError(message(e));
      setLoadState("error");
    }
  }, []);

  React.useEffect(() => {
    load();
    return () => clearTimeout(timer.current);
  }, [load]);

  const update = React.useCallback((patch: Partial<UserSettings>) => {
    const keys = Object.keys(patch) as (keyof UserSettings)[];
    const previous = Object.fromEntries(
      keys.map((k) => [k, current.current[k]]),
    ) as Partial<UserSettings>;

    setSettings((s) => ({ ...s, ...patch })); // optimistic
    clearTimeout(timer.current);
    if (pending.current === 0) failed.current = false;
    pending.current += 1;
    setSaveState("saving");
    setError("");

    queue.current = queue.current.then(async () => {
      try {
        await api("/api/me/settings", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(patch),
        });
      } catch (e) {
        failed.current = true;
        setSettings((s) => ({ ...s, ...previous })); // roll back just these fields
        setError(message(e));
      } finally {
        pending.current -= 1;
        if (pending.current === 0) {
          if (failed.current) {
            setSaveState("error");
          } else {
            setSaveState("saved");
            timer.current = setTimeout(() => setSaveState("idle"), 2000);
          }
        }
      }
    });
  }, []);

  return { settings, loadState, saveState, error, update, reload: load };
}
