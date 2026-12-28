"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { TearLine } from "@/components/ui/tear-line";
import { buttonClasses } from "@/components/ui/variants";
import { legalLinks } from "@/config/legal";
import { supportEmail, supportPhone } from "@/config/site";
import { formatStamp } from "@/features/account/lib";
import { CancelDialog } from "@/features/bookings/components/cancel-dialog";
import {
  amountLabel,
  departsIn,
  money,
  paymentMethodLabel,
  perPerson,
  dayLabel,
  refundPreview,
  travellersWord,
  type TripPack,
  tripPack,
} from "@/features/bookings/lib";
import type { UserBooking } from "@/features/bookings/types";
import { GENDER_LABEL, ageOn, travelerName } from "@/features/travelers/lib";
import { StationRoute } from "@/features/tours/components/route-line";
import { cn } from "@/lib/cn";
import { formatTicketDate } from "@/lib/format";

const DAY = 86_400_000;
const shift = (iso: string, days: number) => new Date(Date.parse(iso.slice(0, 10)) + days * DAY).toISOString();

const card = "rounded-ticket bg-card";
const cardTitle = "m-0 type-h3";

/**
 * T13 · a paid booking: the boarding pass (dates, coordinator), travellers and
 * payment side by side, the countdown, and what cancelling today gives back.
 * Stay isn't in the booking response yet, so that part of the canvas is left out.
 * The trip pack row follows when the backend actually sends it (tripPack).
 */
/** The countdown stop for the trip pack, or the day-before email when it's too late for a pack. */
function packStop(pack: TripPack, eve: string, today: string) {
  if (!pack) return { when: dayLabel(eve, today), what: "Departure email", done: eve.slice(0, 10) <= today };
  if (!("day" in pack)) return { when: "Shortly", what: "Trip pack lands", done: false };
  return { when: dayLabel(pack.day, today), what: "Trip pack lands", done: pack.day.slice(0, 10) <= today };
}

function coordinatorNote(pack: TripPack, eve: string, today: string) {
  if (!pack) return `Name & number in your departure email (${dayLabel(eve, today)})`;
  if (!("day" in pack)) return "Name & number in your trip pack, coming shortly";
  return `Name & number in your trip pack (${dayLabel(pack.day, today)})`;
}

export function ConfirmedBooking({
  booking: b,
  today,
  onCancelled,
}: {
  booking: UserBooking;
  today: string;
  /** Reloads the booking once it has been cancelled. */
  onCancelled: () => void;
}) {
  const refund = refundPreview(b, today);
  const ended = b.endDate.slice(0, 10) < today;
  const pack = tripPack(b);
  const eve = shift(b.startDate, -1);
  const countdown = [
    { when: formatStamp(b.createdAt).split(" · ")[0], what: "Booked & paid", done: true },
    ...(refund.lastDay && refund.backPercent > 0
      ? [{ when: refund.lastDay, what: `Last day for ${refund.backPercent}% back`, done: false }]
      : []),
    packStop(pack, eve, today),
    { when: dayLabel(b.startDate, today), what: "Just show up", done: b.startDate.slice(0, 10) <= today },
  ];

  return (
    <>
      <PassCard booking={b} today={today} ended={ended} coordinator={coordinatorNote(pack, eve, today)} />

      <div className="grid items-start gap-6 md:grid-cols-2">
        <section aria-labelledby="who-h" className={cn(card, "flex flex-col gap-3 p-6")}>
          <h2 id="who-h" className={cardTitle}>
            Travellers · {b.travelerCount}
          </h2>
          <ul className="m-0 list-none p-0">
            {b.travelers.map((t) => (
              <li key={t.id} className="flex justify-between gap-3 border-t border-rule py-3">
                <span className="text-[16px] font-bold leading-[1.2]">{travelerName(t)}</span>
                <span className="text-[13px] leading-[1.3] text-muted">
                  {GENDER_LABEL[t.gender][0]} · {ageOn(t.dateOfBirth, b.startDate)}
                </span>
              </li>
            ))}
          </ul>
          <p className="m-0 text-[13px] leading-[1.45] text-muted">
            Spelling wrong? Fix it in <Link href="/profile#travellers">Saved travellers</Link>. Seats can’t be passed to someone
            else.
          </p>
        </section>

        <PaymentCard booking={b} />
      </div>

      {!ended && <Countdown stops={countdown} />}

      {/* Cancelling stops once the trip starts (the backend refuses from the start date). */}
      {b.startDate.slice(0, 10) > today && (
        <PlansChanged booking={b} refund={refund} today={today} onCancelled={onCancelled} />
      )}

      <Questions code={b.code} />
    </>
  );
}

/** The pass: code, status, trip name and the depart → return route. */
function PassCard({
  booking: b,
  today,
  ended,
  coordinator,
}: {
  booking: UserBooking;
  today: string;
  ended: boolean;
  coordinator: string;
}) {
  return (
    <section aria-labelledby="trip-h" className={card}>
      <div className="flex flex-col gap-5 p-5 md:p-7">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[14px] text-muted">
          <span>
            Your pass · <span className="font-mono">{b.code}</span>
          </span>
          {!ended && <span className="font-medium text-ink">{departsIn(b.startDate, today)}</span>}
        </div>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex min-w-0 flex-col gap-3">
            <Badge tone={ended ? "muted" : "open"}>{ended ? "Travelled" : "Confirmed · paid in full"}</Badge>
            <h1 id="trip-h" className="m-0 type-h1">
              {b.tripName}
            </h1>
          </div>
          <Link href={`/trips/${b.tripSlug}`} className="py-3.5 text-[15px] font-semibold leading-none text-link underline underline-offset-4">
            Day-by-day plan
          </Link>
        </div>
        <StationRoute
          tone={ended ? "muted" : "ink"}
          from={
            <span className="flex flex-col gap-0.5">
              <span className="type-stub text-muted">Depart</span>
              <span className="font-mono text-[18px] font-medium leading-[1.2]">
                {formatTicketDate(b.startDate, { year: b.startDate.slice(0, 4) !== today.slice(0, 4) })}
              </span>
            </span>
          }
          to={
            <span className="flex flex-col gap-0.5">
              <span className="type-stub text-muted">Return</span>
              <span className="font-mono text-[18px] font-medium leading-[1.2]">
                {formatTicketDate(b.endDate, { year: b.endDate.slice(0, 4) !== today.slice(0, 4) })}
              </span>
            </span>
          }
        />
      </div>
      <TearLine />
      <dl className="m-0 grid grid-cols-1 gap-x-6 gap-y-5 p-5 md:grid-cols-2 md:px-7">
        <Fact label="Destination">
          <span className="text-[15px] font-semibold leading-[1.35]">{b.destinationName}</span>
        </Fact>
        <Fact label="Coordinator">
          <span className="text-[15px] font-semibold leading-[1.35]">{coordinator}</span>
        </Fact>
      </dl>
    </section>
  );
}

function PaymentCard({ booking: b }: { booking: UserBooking }) {
  return (
    <section aria-labelledby="paid-h" className={cn(card, "flex flex-col gap-3 p-6")}>
      <h2 id="paid-h" className={cardTitle}>
        Payment
      </h2>
      <div className="flex justify-between gap-3 text-[15px] leading-[1.3]">
        <span>
          {money(perPerson(b), b.currency)} × {travellersWord(b.travelerCount)}
        </span>
        <span className="font-mono">{amountLabel(b)}</span>
      </div>
      <div className="flex justify-between gap-3 text-[15px] leading-[1.3] text-muted">
        <span>Taxes</span>
        <span>Included</span>
      </div>
      <div className="flex items-baseline justify-between gap-3 border-t border-rule pt-3">
        <span className="text-[17px] font-extrabold leading-none">Paid</span>
        <span className="text-[26px] font-extrabold leading-none">{amountLabel(b)}</span>
      </div>
      {(b.paymentMethod || b.paymentReferenceId) && (
        <span className="text-[13px] leading-normal text-muted">
          {/* "UPI · ref pay_…": Razorpay ids are case-sensitive, so they stay as sent. */}
          {paymentMethodLabel(b.paymentMethod)}
          {b.paymentMethod && b.paymentReferenceId && " · "}
          {b.paymentReferenceId && (
            <>
              Ref <span className="font-mono">{b.paymentReferenceId}</span>
            </>
          )}
        </span>
      )}
    </section>
  );
}

/** A route: done stops are filled ink, the trip itself is the red stop at the end. */
function Countdown({ stops }: { stops: { when: string; what: string; done: boolean }[] }) {
  return (
    <section aria-labelledby="when-h" className={cn(card, "flex flex-col gap-4 p-6")}>
      <h2 id="when-h" className={cardTitle}>
        Countdown
      </h2>
      <ol className="m-0 grid list-none grid-cols-2 gap-x-4 gap-y-6 p-0 md:grid-cols-4 md:gap-x-0">
        {stops.map((c, i) => {
          const last = i === stops.length - 1;
          return (
            <li key={c.what} className="flex flex-col gap-2.5">
              <span aria-hidden className="flex items-center">
                <span
                  className={cn(
                    "shrink-0 rounded-full",
                    last ? "size-3.5 bg-red" : "size-2.5",
                    !last && (c.done ? "bg-ink" : "bg-card shadow-[inset_0_0_0_3px_var(--g-ink)]"),
                  )}
                />
                {!last && <span className={cn("h-[3px] flex-1", c.done ? "bg-ink" : "bg-rule")} />}
              </span>
              <span className="pr-3 text-[13px] leading-none text-muted">
                {c.when}
                {c.done ? " · done" : ""}
              </span>
              <span className="pr-3 text-[16px] font-bold leading-[1.25]">{c.what}</span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function Questions({ code }: { code: string }) {
  return (
    <p className="m-0 text-[14px] leading-normal text-muted">
      Questions?{" "}
      {supportPhone && (
        <>
          Call <a href={supportPhone.href}>{supportPhone.display}</a> or write
        </>
      )}
      {!supportPhone && "Write"} to <a href={`mailto:${supportEmail}`}>{supportEmail}</a> and quote {code}.
    </p>
  );
}

/**
 * "Plans changed?": roughly what cancelling today gives back. "Cancel booking"
 * opens the cancel dialog, which quotes the exact refund from the backend.
 */
function PlansChanged({
  booking: b,
  refund,
  today,
  onCancelled,
}: {
  booking: UserBooking;
  refund: ReturnType<typeof refundPreview>;
  today: string;
  onCancelled: () => void;
}) {
  const back = money(refund.back, b.currency);
  return (
    <section
      aria-labelledby="change-h"
      className="flex flex-wrap items-center gap-x-8 gap-y-4 rounded-ticket bg-sunk p-6"
    >
      <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-2">
        <h2 id="change-h" className={cardTitle}>
          Plans changed?
        </h2>
        <p className="m-0 text-[15px] leading-[1.55] text-muted">
          {refund.backPercent > 0 ? (
            <>
              Cancel today and get <strong className="text-ink">{back} back</strong> ({refund.backPercent}%).
              {refund.lastDay && refund.nextBackPercent !== null && (
                <>
                  {" "}
                  That drops to {refund.nextBackPercent > 0 ? `${refund.nextBackPercent}%` : "nothing"} after {refund.lastDay}, so
                  don’t sit on it.
                </>
              )}
            </>
          ) : (
            "It’s under 7 days to go, so cancelling now doesn’t bring anything back."
          )}{" "}
          <Link href={legalLinks.cancellation.href}>Refund rules</Link>
        </p>
      </div>
      <CancelDialog
        booking={b}
        today={today}
        onCancelled={onCancelled}
        trigger={
          <button type="button" className={buttonClasses({ variant: "destructive", className: "h-12 px-5 text-[15px]" })}>
            Cancel booking
          </button>
        }
      />
    </section>
  );
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-1">
      <dt className="type-stub text-muted">{label}</dt>
      <dd className="m-0 flex flex-col gap-1">{children}</dd>
    </div>
  );
}
