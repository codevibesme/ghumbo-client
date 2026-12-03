import { useEffect, useSyncExternalStore } from "react";
import { getUnreadCount } from "./api";

/*
 * The unread count, shared by the bell and the /notifications page so marking
 * a row read updates the badge at once. Refreshed on mount, when the tab comes
 * back into view, and every 60s while it's visible. No websockets for now.
 */

const POLL_MS = 60_000;

let unread: number | null = null;
const listeners = new Set<() => void>();
let inFlight: Promise<void> | null = null;

function emit(next: number | null) {
  unread = next;
  for (const l of listeners) l();
}

export function refreshUnread() {
  inFlight ??= getUnreadCount()
    .then(({ count }) => emit(count))
    // Keep the last count on a blip; the next tick tries again.
    .catch(() => {})
    .finally(() => {
      inFlight = null;
    });
  return inFlight;
}

/** Optimistic updates after mark-read; the next refresh corrects any drift. */
export function adjustUnread(by: number) {
  if (unread !== null) emit(Math.max(0, unread + by));
}
export function clearUnread() {
  emit(0);
}

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  return () => listeners.delete(onChange);
}

/** Unread count while signed in; `null` until the first load (no badge yet). */
export function useUnreadCount(enabled: boolean): number | null {
  const count = useSyncExternalStore(
    subscribe,
    () => unread,
    () => null,
  );

  useEffect(() => {
    if (!enabled) return;
    const tick = () => {
      if (document.visibilityState === "visible") refreshUnread();
    };
    tick();
    const interval = setInterval(tick, POLL_MS);
    document.addEventListener("visibilitychange", tick);
    window.addEventListener("focus", tick);
    return () => {
      clearInterval(interval);
      document.removeEventListener("visibilitychange", tick);
      window.removeEventListener("focus", tick);
    };
  }, [enabled]);

  return enabled ? count : null;
}
