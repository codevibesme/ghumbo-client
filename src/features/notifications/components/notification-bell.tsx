"use client";

import { Bell } from "lucide-react";
import Link from "next/link";
import { Popover } from "radix-ui";
import { useState } from "react";
import { useNotifications } from "../hooks";
import { badgeText } from "../lib";
import { useUnreadCount } from "../store";
import { NotificationList } from "./notification-list";

/*
 * Header bell (canvas NInAppD / NInAppParts). Desktop opens a 420px panel;
 * below 720px it links to /notifications instead of opening a sheet.
 * Opening the panel doesn't clear the badge; following a row marks it read.
 */

const bellButton =
  "relative inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-transparent text-ink no-underline hover:bg-sunk";

function Badge({ count }: { count: number | null }) {
  if (!count) return null;
  return (
    <span
      aria-hidden
      className="absolute top-0.5 right-0.5 inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full border-2 border-stock bg-red px-1 text-[11px] font-semibold leading-none text-stock"
    >
      {badgeText(count)}
    </span>
  );
}

const bellLabel = (count: number | null) => (count ? `Notifications, ${count} unread` : "Notifications");

/** Phones: a link to /notifications. */
export function NotificationBellLink() {
  const count = useUnreadCount(true);
  return (
    <Link href="/notifications" aria-label={bellLabel(count)} className={bellButton}>
      <Bell size={20} aria-hidden />
      <Badge count={count} />
    </Link>
  );
}

/** Desktop: opens the panel. */
export function NotificationBell() {
  const count = useUnreadCount(true);
  const [open, setOpen] = useState(false);

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger
        aria-label={bellLabel(count)}
        className={`${bellButton} data-[state=open]:bg-passport-tint`}
      >
        <Bell size={20} aria-hidden />
        <Badge count={count} />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          align="end"
          sideOffset={10}
          collisionPadding={16}
          aria-label="Notifications"
          className="z-50 flex w-[420px] max-w-[calc(100vw-32px)] flex-col overflow-hidden rounded-ticket bg-card text-ink shadow-[0_24px_60px_rgb(15_22_32/0.18)]"
        >
          <Panel onNavigate={() => setOpen(false)} />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}

// Popover content mounts only while open, so each open loads a fresh list.
function Panel({ onNavigate }: { onNavigate: () => void }) {
  const list = useNotifications(true);
  const count = useUnreadCount(true);
  const hasUnread = list.load.status === "ready" && list.load.items.some((n) => !n.readAt);

  return (
    <>
      <div className="flex items-center justify-between gap-3 border-b border-rule px-5 pt-4 pb-3">
        <h2 className="m-0 text-[28px] font-extrabold leading-none [font-stretch:72%]">
          Notifications
          {count ? (
            <span className="ml-2 align-[4px] font-sans text-[13px] font-semibold text-red">
              {count} new
            </span>
          ) : null}
        </h2>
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
      <div className="max-h-[min(640px,calc(100vh-200px))] overflow-y-auto">
        <NotificationList list={list} variant="panel" onNavigate={onNavigate} />
      </div>
      <div className="flex items-center justify-between border-t border-rule px-5 py-1">
        <span className="text-[13px] text-muted">Last 30 days</span>
        <Link href="/profile#notifications" onClick={onNavigate} className="py-3 text-[14px] font-semibold text-link">
          Notification settings →
        </Link>
      </div>
    </>
  );
}
