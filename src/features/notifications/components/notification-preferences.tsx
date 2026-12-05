"use client";

import { useEffect, useState } from "react";
import { SwitchRow } from "@/components/ui/switch";
import { ApiError } from "@/lib/api";
import {
  getNotificationPreferences,
  type NotificationPreferences as Prefs,
  updateNotificationPreferences,
} from "../api";

/*
 * T14 Profile · Notifications (canvas T14ProfileD / M). The switches cover
 * lifecycle messages (welcome, checkout reminders, after the trip) and offers.
 * Booking, payment, refund and sign-in messages always go, whatever is set here.
 */

const ROWS: { key: keyof Prefs; title: string; description: string }[] = [
  {
    key: "email",
    title: "Trip tips by email",
    description: "Welcome notes, checkout reminders and after-trip emails.",
  },
  {
    key: "whatsapp",
    title: "Trip tips on WhatsApp",
    description: "The same reminders on WhatsApp, once we switch it on.",
  },
  {
    key: "promotions",
    title: "Offers and new trips",
    description: "New departures and destinations. Unsubscribe any time.",
  },
];

type Load = { status: "loading" } | { status: "error" } | { status: "ready"; prefs: Prefs };

export function NotificationPreferences() {
  const [load, setLoad] = useState<Load>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);
  const [saving, setSaving] = useState<keyof Prefs | null>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let live = true;
    getNotificationPreferences().then(
      (prefs) => live && setLoad({ status: "ready", prefs }),
      () => live && setLoad({ status: "error" }),
    );
    return () => {
      live = false;
    };
  }, [attempt]);

  const toggle = (key: keyof Prefs, value: boolean) => {
    if (load.status !== "ready") return;
    const before = load.prefs;
    setLoad({ status: "ready", prefs: { ...before, [key]: value } });
    setSaving(key);
    setMessage("");
    updateNotificationPreferences({ [key]: value })
      .then(() => setMessage("Saved."))
      .catch((err) => {
        setLoad({ status: "ready", prefs: before });
        setMessage(
          err instanceof ApiError && err.status === 422
            ? "Keep email or WhatsApp on so trip tips can reach you."
            : "Couldn’t save that. Try again.",
        );
      })
      .finally(() => setSaving(null));
  };

  return (
    <section
      id="notifications"
      aria-labelledby="notifications-h"
      className="flex scroll-mt-6 flex-col gap-4 rounded-ticket border-[1.5px] border-line bg-card px-4 pt-4 pb-2 md:px-6 md:pt-6"
    >
      <div className="flex flex-col gap-1">
        <h2 id="notifications-h" className="m-0 type-h3">
          Notifications
        </h2>
        <p className="m-0 type-small text-muted">
          Booking, payment, refund and sign-in messages always reach you. These cover everything else.
        </p>
      </div>

      {load.status === "loading" ? (
        <div aria-busy="true" className="flex flex-col">
          <span className="sr-only">Loading notification settings…</span>
          {ROWS.map((r) => (
            <div key={r.key} className="h-[72px] border-t-[1.5px] border-rule py-3">
              <div className="h-full animate-pulse rounded-chip bg-sunk" />
            </div>
          ))}
        </div>
      ) : load.status === "error" ? (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t-[1.5px] border-rule py-4">
          <p className="m-0 type-small text-muted">Couldn’t load your notification settings.</p>
          <button
            type="button"
            onClick={() => {
              setLoad({ status: "loading" });
              setAttempt((a) => a + 1);
            }}
            className="cursor-pointer border-0 bg-transparent py-3 text-[14px] font-semibold text-link underline"
          >
            Try again
          </button>
        </div>
      ) : (
        <div className="flex flex-col">
          {ROWS.map((r) => {
            const prefs = load.prefs;
            // One of email / WhatsApp has to stay on; the backend refuses otherwise.
            const lastChannel =
              (r.key === "email" && prefs.email && !prefs.whatsapp) ||
              (r.key === "whatsapp" && prefs.whatsapp && !prefs.email);
            return (
              <SwitchRow
                key={r.key}
                title={r.title}
                description={lastChannel ? `${r.description} Keep email or WhatsApp on.` : r.description}
                checked={prefs[r.key]}
                disabled={lastChannel || saving !== null}
                onCheckedChange={(v) => toggle(r.key, v)}
                className="border-t-[1.5px] border-rule py-3"
              />
            );
          })}
          <p role="status" className="m-0 min-h-8 py-2 type-small text-muted">
            {message}
          </p>
        </div>
      )}
    </section>
  );
}
