/** One row in the bell. The backend builds the copy (utilities/in-app-notification.ts). */
export type NotificationKind = "ok" | "warn" | "alert" | "cancel" | "money";

export type AppNotification = {
  /** Notification id; mark-read takes this. */
  id: string;
  kind: NotificationKind;
  title: string;
  body: string;
  /** Client route, e.g. /my-trips/:id */
  href: string;
  action: { label: string; href: string } | null;
  createdAt: string;
  readAt: string | null;
};
