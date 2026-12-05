import { api } from "@/lib/api";
import type { Paginated } from "@/lib/api";
import type { AppNotification } from "./types";

export const NOTIFICATIONS_PAGE_SIZE = 20;

/** The signed-in traveller's notifications from the last 30 days, newest first. */
export function getNotifications(page = 1) {
  return api<Paginated<AppNotification>>(
    "GET",
    `/in-app-notifications?page=${page}&size=${NOTIFICATIONS_PAGE_SIZE}`,
  );
}

export function getUnreadCount() {
  return api<{ count: number }>("GET", "/in-app-notifications/unread-count");
}

export function markNotificationRead(id: string) {
  return api<unknown>("PATCH", `/in-app-notifications/read/${encodeURIComponent(id)}`);
}

export function markAllNotificationsRead() {
  return api<unknown>("PATCH", "/in-app-notifications/read/all");
}

/** Lifecycle messages by email / WhatsApp, and offers. Trip and sign-in messages ignore these. */
export type NotificationPreferences = { email: boolean; whatsapp: boolean; promotions: boolean };

export function getNotificationPreferences() {
  return api<NotificationPreferences>("GET", "/notification-preferences");
}

/** Send only what changed. 422 if email and WhatsApp would both be off. */
export function updateNotificationPreferences(changes: Partial<NotificationPreferences>) {
  return api<unknown>("PATCH", "/notification-preferences", changes);
}
