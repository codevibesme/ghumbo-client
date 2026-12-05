import { useCallback, useEffect, useState } from "react";
import { getNotifications, markAllNotificationsRead, markNotificationRead } from "./api";
import { adjustUnread, clearUnread, refreshUnread } from "./store";
import type { AppNotification } from "./types";

export type NotificationsLoad =
  | { status: "loading" }
  | { status: "error" }
  | { status: "ready"; items: AppNotification[]; hasMore: boolean; loadingMore: boolean };

/** The list behind the bell panel and /notifications. Loads page 1 when `enabled` turns on. */
export function useNotifications(enabled: boolean) {
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState<{ attempt: number; load: NotificationsLoad } | null>(null);
  const [page, setPage] = useState(1);

  useEffect(() => {
    if (!enabled) return;
    let live = true;
    getNotifications(1).then(
      (res) => {
        if (!live) return;
        setPage(1);
        setState({ attempt, load: { status: "ready", items: res.data, hasMore: res.hasNext, loadingMore: false } });
        // The list is fresh, so the badge should be too.
        refreshUnread();
      },
      () => live && setState({ attempt, load: { status: "error" } }),
    );
    return () => {
      live = false;
    };
  }, [enabled, attempt]);

  const load: NotificationsLoad = state && state.attempt === attempt ? state.load : { status: "loading" };

  const retry = useCallback(() => setAttempt((a) => a + 1), []);

  const update = useCallback((fn: (items: AppNotification[]) => AppNotification[]) => {
    setState((prev) =>
      prev && prev.load.status === "ready" ? { ...prev, load: { ...prev.load, items: fn(prev.load.items) } } : prev,
    );
  }, []);

  const loadMore = useCallback(() => {
    setState((prev) =>
      prev && prev.load.status === "ready" ? { ...prev, load: { ...prev.load, loadingMore: true } } : prev,
    );
    const next = page + 1;
    getNotifications(next).then(
      (res) => {
        setPage(next);
        setState((prev) => {
          if (!prev || prev.load.status !== "ready") return prev;
          // Rows that arrived meanwhile shift pages; skip what's already shown.
          const seen = new Set(prev.load.items.map((n) => n.id));
          return {
            ...prev,
            load: {
              status: "ready",
              items: [...prev.load.items, ...res.data.filter((n) => !seen.has(n.id))],
              hasMore: res.hasNext,
              loadingMore: false,
            },
          };
        });
      },
      () =>
        setState((prev) =>
          prev && prev.load.status === "ready" ? { ...prev, load: { ...prev.load, loadingMore: false } } : prev,
        ),
    );
  }, [page]);

  const markRead = useCallback(
    (n: AppNotification) => {
      if (n.readAt) return;
      const at = new Date().toISOString();
      update((items) => items.map((item) => (item.id === n.id ? { ...item, readAt: at } : item)));
      adjustUnread(-1);
      markNotificationRead(n.id).catch(() => refreshUnread());
    },
    [update],
  );

  const markAllRead = useCallback(() => {
    const at = new Date().toISOString();
    update((items) => items.map((n) => (n.readAt ? n : { ...n, readAt: at })));
    clearUnread();
    markAllNotificationsRead().catch(() => refreshUnread());
  }, [update]);

  return { load, retry, loadMore, markRead, markAllRead };
}
