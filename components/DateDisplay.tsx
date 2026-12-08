"use client";

import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

export function DateDisplay() {
  const year = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(), // Client snapshot
    () => null, // Server / prerender snapshot
  );

  return <>{year ?? ""}</>;
}
