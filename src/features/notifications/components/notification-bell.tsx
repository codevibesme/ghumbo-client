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
  "relative inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-ticket border-[1.5px] border-line bg-card text-ink no-underline";

function Badge({ count }: { count: number | null }) {
  if (!count) return null;
  return (
    <span
      aria-hidden
      className="absolute -top-2 -right-2 inline-flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-stock bg-red-fill px-1 font-mono text-[11px] font-semibold leading-none text-on-red"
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
        className={`${bellButton} data-[state=open]:border-passport data-[state=open]:bg-passport data-[state=open]:text-on-passport`}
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
          className="z-50 flex w-[420px] max-w-[calc(100vw-32px)] flex-col overflow-hidden rounded-ticket border-[1.5px] border-line bg-card text-ink shadow-[6px_6px_0_var(--g-line)]"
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
      <div className="flex items-center justify-between gap-3 border-b-[1.5px] border-line px-5 pt-3.5 pb-2.5">
        <h2 className="m-0 text-[20px] font-extrabold leading-none [font-stretch:115%]">
          Notifications
          {count ? (
            <span className="ml-2 align-[3px] font-mono text-[12px] font-semibold tracking-[0.06em] text-red">
              {count} NEW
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
      <div className="flex items-center justify-between border-t-2 border-dashed border-tear bg-stock px-5 py-1">
        <span className="type-stub text-muted">Last 30 days</span>
        <Link href="/profile#notifications" onClick={onNavigate} className="py-3 text-[14px] font-semibold text-link">
          Notification settings →
        </Link>
      </div>
    </>
  );
}
