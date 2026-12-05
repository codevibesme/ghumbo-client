import type { AppNotification } from "./types";

const TIME_ZONE = "Asia/Kolkata";

// Built once: Intl formatters are expensive to construct.
const DAY_KEY = new Intl.DateTimeFormat("en-CA", {
  timeZone: TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});
const DAY_MONTH = new Intl.DateTimeFormat("en-GB", { timeZone: TIME_ZONE, day: "numeric", month: "short" });

const dayKey = (date: Date) => DAY_KEY.format(date);

/** "Just now", "4 min ago", "2 h ago" today; "20 Nov" before that (IST). */
export function notificationTime(createdAt: string, now: number) {
  const at = new Date(createdAt);
  const mins = Math.floor((now - at.getTime()) / 60_000);
  if (dayKey(at) === dayKey(new Date(now))) {
    if (mins < 1) return "Just now";
    if (mins < 60) return `${mins} min ago`;
    return `${Math.floor(mins / 60)} h ago`;
  }
  return DAY_MONTH.format(at);
}

/** Today / Earlier, in IST. Empty groups are dropped. */
export function groupNotifications(items: AppNotification[], now: number) {
  const today = dayKey(new Date(now));
  const groups = [
    { label: "Today", items: items.filter((n) => dayKey(new Date(n.createdAt)) === today) },
    { label: "Earlier", items: items.filter((n) => dayKey(new Date(n.createdAt)) !== today) },
  ];
  return groups.filter((g) => g.items.length);
}

/** "9+" past nine. */
export const badgeText = (count: number) => (count > 9 ? "9+" : String(count));
