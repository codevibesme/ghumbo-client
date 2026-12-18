"use client";

import Link from "next/link";
import { useSignedInUser } from "@/features/account/hooks";
import { NotificationList } from "@/features/notifications/components/notification-list";
import { useNotifications } from "@/features/notifications/hooks";

export function NotificationsView() {
  const user = useSignedInUser("/notifications");
  const list = useNotifications(Boolean(user));
  const hasUnread = list.load.status === "ready" && list.load.items.some((n) => !n.readAt);

  return (
    <>
      <div className="flex flex-col gap-2">
        <div className="flex items-end justify-between gap-3">
          <h1 className="m-0 type-h1">Notifications</h1>
          {hasUnread && (
            <button
              type="button"
              onClick={list.markAllRead}
              className="cursor-pointer border-0 bg-transparent py-3 text-[14px] font-semibold whitespace-nowrap text-link underline"
            >
              Mark all read
            </button>
          )}
        </div>
        <p className="m-0 type-body text-muted">Bookings, payments and refunds from the last 30 days.</p>
      </div>

      {/* Rows run edge to edge on phones, like the canvas. */}
      <div className="-mx-4 min-[45rem]:-mx-6 md:mx-0">
        <NotificationList list={list} variant="page" />
      </div>

      <Link href="/profile#notifications" className="self-center py-3 text-[14px] font-semibold text-link underline underline-offset-4">
        Notification settings
      </Link>
    </>
  );
}
