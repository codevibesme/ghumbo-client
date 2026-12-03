"use client";

import { Bell, Check, IndianRupee, RefreshCw, X } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { buttonClasses } from "@/components/ui/variants";
import { useNow } from "@/features/bookings/hooks";
import { cn } from "@/lib/cn";
import type { useNotifications } from "../hooks";
import { groupNotifications, notificationTime } from "../lib";
import type { AppNotification, NotificationKind } from "../types";

/*
 * The rows behind the bell (desktop panel) and /notifications (mobile page).
 * Canvas: ticket-notify · In-app (NInAppD / NInAppM / NInAppParts).
 */

const KIND: Record<NotificationKind, { className: string; icon: ReactNode }> = {
  ok: { className: "bg-green-tint text-green", icon: <Check size={18} strokeWidth={2.25} aria-hidden /> },
  money: { className: "bg-green-tint text-green", icon: <IndianRupee size={17} strokeWidth={2.25} aria-hidden /> },
  cancel: { className: "bg-rule text-muted", icon: <X size={18} strokeWidth={2.25} aria-hidden /> },
  // Flap yellow keeps dark ink in both themes.
  warn: { className: "bg-flap text-[#1a2230]", icon: <Bang /> },
  alert: { className: "bg-red-fill text-on-red", icon: <Bang /> },
};

function Bang() {
  return (
    <span aria-hidden className="font-mono text-[15px] font-semibold leading-none">
      !
    </span>
  );
}

type List = ReturnType<typeof useNotifications>;

export function NotificationList({
  list,
  variant,
  onNavigate,
}: {
  list: List;
  variant: "panel" | "page";
  /** Called after a row or button is followed (closes the panel). */
  onNavigate?: () => void;
}) {
  const now = useNow();
  const { load } = list;
  const pad = variant === "panel" ? "px-5" : "px-4 md:px-5";

  if (load.status === "loading" || now === null)
    return (
      <div aria-busy="true">
        <span className="sr-only">Loading notifications…</span>
        {[70, 58, 46].map((w, i) => (
          <div key={w} className={cn("flex gap-3.5 py-3.5", pad, i > 0 && "border-t border-rule")}>
            <span className="size-9 shrink-0 animate-pulse rounded-full bg-sunk" />
            <span className="flex flex-1 flex-col gap-2 pt-1">
              <span className="h-3 animate-pulse rounded-sm bg-sunk" style={{ width: `${w}%` }} />
              <span className="h-2.5 w-[90%] animate-pulse rounded-sm bg-sunk" />
            </span>
          </div>
        ))}
      </div>
    );

  if (load.status === "error")
    return (
      <div className={cn("flex flex-col items-start gap-2.5 py-6", pad)}>
        <p className="m-0 text-[16px] font-bold leading-snug">Couldn’t load notifications</p>
        <p className="m-0 type-body text-muted">Your bookings are fine. This is just the list.</p>
        <button type="button" onClick={list.retry} className={buttonClasses({ variant: "secondary", size: "m" })}>
          <RefreshCw size={16} aria-hidden /> Try again
        </button>
      </div>
    );

  if (!load.items.length)
    return (
      <div className={cn("flex flex-col items-center gap-2.5 py-9 text-center", pad)}>
        <span className="inline-flex size-13 items-center justify-center rounded-full border-2 border-dashed border-tear text-muted">
          <Bell size={20} aria-hidden />
        </span>
        <p className="m-0 text-[17px] font-bold leading-snug">All quiet here</p>
        <p className="m-0 max-w-[30ch] type-body text-muted">
          Booking, payment and refund updates show up here, and in your email.
        </p>
        <Link href="/trips" onClick={onNavigate} className="py-2.5 text-[14px] font-semibold text-link">
          Find a trip →
        </Link>
      </div>
    );

  return (
    <>
      {groupNotifications(load.items, now).map((group, gi) => (
        <section key={group.label} aria-label={group.label}>
          <h3 className={cn("m-0 pt-3.5 pb-2 type-stub text-muted", pad, gi > 0 && "border-t border-rule")}>
            {group.label}
          </h3>
          <ul
            className={cn(
              "m-0 list-none p-0",
              variant === "page" && "border-y-[1.5px] border-line bg-card md:rounded-ticket md:border-x-[1.5px]",
            )}
          >
            {group.items.map((n, i) => (
              <li key={n.id} className={cn("relative", i > 0 && "border-t border-rule")}>
                <Row n={n} now={now} pad={pad} list={list} onNavigate={onNavigate} />
              </li>
            ))}
          </ul>
        </section>
      ))}
      {load.hasMore && (
        <div className={cn("py-4", pad, variant === "panel" && "border-t border-rule")}>
          <button
            type="button"
            onClick={list.loadMore}
            disabled={load.loadingMore}
            className={buttonClasses({ variant: "secondary", size: "m", fullWidth: true })}
          >
            {load.loadingMore ? "Loading…" : "Load older"}
          </button>
        </div>
      )}
    </>
  );
}

function Row({
  n,
  now,
  pad,
  list,
  onNavigate,
}: {
  n: AppNotification;
  now: number;
  pad: string;
  list: List;
  onNavigate?: () => void;
}) {
  const unread = !n.readAt;
  const follow = () => {
    list.markRead(n);
    onNavigate?.();
  };
  const kind = KIND[n.kind];

  return (
    <div
      className={cn(
        "flex items-start gap-3.5 py-3.5 transition-colors hover:bg-sunk",
        pad,
        unread ? "bg-passport-tint/40 shadow-[inset_3px_0_0_var(--g-passport)]" : "bg-card",
        n.kind === "alert" && "shadow-[inset_3px_0_0_var(--g-red-fill)]",
      )}
    >
      <span className={cn("inline-flex size-9 shrink-0 items-center justify-center rounded-full", kind.className)}>
        {kind.icon}
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        {/* The title link covers the whole row; the button below sits above it. */}
        <Link
          href={n.href}
          onClick={follow}
          className={cn(
            "text-[15px] leading-snug no-underline after:absolute after:inset-0 after:content-['']",
            unread ? "font-bold text-ink" : "font-semibold text-ink/85",
          )}
        >
          {unread && <span className="sr-only">Unread: </span>}
          {n.title}
        </Link>
        <span className="text-[14px] leading-[1.4] text-muted">{n.body}</span>
        <span className="mt-0.5 font-mono text-[11px] font-medium uppercase leading-tight tracking-[0.06em] text-muted">
          {notificationTime(n.createdAt, now)}
        </span>
        {n.action && (
          <Link
            href={n.action.href}
            onClick={follow}
            className={buttonClasses({
              variant: "danger",
              size: "m",
              className: "relative z-10 mt-1.5 h-9 self-start px-3.5 text-[14px]",
            })}
          >
            {n.action.label}
          </Link>
        )}
      </span>
      {unread ? (
        <span aria-hidden className="mt-1.5 size-2.5 shrink-0 rounded-full bg-passport" />
      ) : (
        <span aria-hidden className="w-2.5 shrink-0" />
      )}
    </div>
  );
}
