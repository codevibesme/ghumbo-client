"use client";

import { RefreshCw, SearchX } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { EmptyState } from "@/components/ui/empty-state";
import { TearLine } from "@/components/ui/tear-line";
import { buttonClasses } from "@/components/ui/variants";
import { supportEmail, supportPhone } from "@/config/site";
import { useSignedInUser } from "@/features/account/hooks";
import { formatStamp } from "@/features/account/lib";
import { PayButton } from "@/features/bookings/components/pay-button";
import { useMyBooking, useNow } from "@/features/bookings/hooks";
import {
  VIEW_META,
  amountLabel,
  bookingView,
  cancelledRefund,
  clock,
  money,
  firstNames,
  rebookHref,
  secondsLeft,
} from "@/features/bookings/lib";
import type { UserBooking } from "@/features/bookings/types";
import { StationRoute } from "@/features/tours/components/route-line";
import { formatTicketDate } from "@/lib/format";
import { cn } from "@/lib/cn";
import { useToday } from "@/lib/use-today";
import { ConfirmedBooking } from "./confirmed-booking";

export function BookingDetail({ id }: { id: string }) {
  const user = useSignedInUser(`/my-trips/${encodeURIComponent(id)}`);
  // Unpaid bookings are re-read every 5s, so a payment that clears (or a hold that ends) shows without a refresh.
  const { result, retry } = useMyBooking(id, Boolean(user), 5000);
  const now = useNow();
  const today = useToday();

  const crumbs = (code?: string) => <Breadcrumb items={[{ label: "My trips", href: "/my-trips" }, { label: code ?? "Booking" }]} />;

  if (!user || result.status === "loading" || now === null || !today) {
    return (
      <>
        {crumbs()}
        <div className="flex min-h-[60vh] flex-col gap-6" aria-busy="true">
          <span className="sr-only">Loading your booking…</span>
          <div className="h-24 w-2/3 animate-pulse rounded-ticket bg-rule" />
          <div className="h-72 animate-pulse rounded-ticket bg-card" />
        </div>
      </>
    );
  }

  if (result.status === "error") {
    return (
      <>
        {crumbs()}
        {result.notFound ? (
          <EmptyState
            icon={<SearchX size={22} aria-hidden />}
            title="We can’t find that booking"
            action={
              <Link href="/my-trips" className={buttonClasses({ variant: "secondary", size: "m" })}>
                Back to my trips
              </Link>
            }
          >
            It isn’t one of your bookings. Find it under My trips, or check you’re signed in with the right account.
          </EmptyState>
        ) : (
          <EmptyState
            icon={<RefreshCw size={22} aria-hidden />}
            title="We couldn’t load this booking"
            action={
              <button type="button" onClick={retry} className={buttonClasses({ variant: "secondary", size: "m" })}>
                Try again
              </button>
            }
          >
            Your booking is safe. This one’s on our side; give it a moment and try again.
          </EmptyState>
        )}
      </>
    );
  }

  const b = result.data;
  const view = bookingView(b, now);
  return (
    <>
      {crumbs(b.code)}
      {view === "pending" && <Pending booking={b} onGone={retry} />}
      {view === "confirmed" && <ConfirmedBooking booking={b} today={today} onCancelled={retry} />}
      {view === "expired" && <Expired booking={b} />}
      {view === "cancelled" && <Cancelled booking={b} />}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* T13c · payment pending                                              */
/* ------------------------------------------------------------------ */

function Pending({ booking: b, onGone }: { booking: UserBooking; onGone: () => void }) {
  const now = useNow();
  const left = now === null ? null : secondsLeft(b.expiresAt, now);
  const value = left === null ? "--:--" : clock(left);
  return (
    <>
      <section aria-labelledby="trip-h" className="flex flex-col rounded-ticket bg-card">
        <div className="flex flex-wrap items-center gap-x-10 gap-y-6 p-5 md:p-7">
          <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-3">
            <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <Badge tone={VIEW_META.pending.tone}>{VIEW_META.pending.label}</Badge>
              <span className="font-mono text-[14px] text-muted">{b.code}</span>
            </span>
            <h1 id="trip-h" className="m-0 type-h1">
              {b.tripName}
            </h1>
            <p className="m-0 max-w-[52ch] type-body-l text-muted">
              Not booked yet: nothing’s been charged. Pay before the timer runs out and the seats are yours. After that, they
              go back on sale.
            </p>
          </div>
          <div className="flex flex-[0_1_340px] flex-col items-stretch gap-3">
            <span
              role="timer"
              aria-live="off"
              className="on-board flex flex-col items-center gap-3 rounded-ticket bg-board p-5 text-[15px] text-board-label"
            >
              Seats held for <span className="sr-only">{value}</span>
              <FlapClock value={value} low={left !== null && left <= 120} />
            </span>
            <PayButton booking={b} fullWidth label={`Pay ${amountLabel(b)}`} onGone={onGone} />
            <span className="text-center text-[13px] text-muted">Opens Razorpay’s secure checkout</span>
          </div>
        </div>
        <TearLine />
        <div className="flex flex-col gap-5 px-5 pt-5 pb-6 md:px-7">
          <TripRoute booking={b} />
          <dl className="m-0 grid grid-cols-2 gap-x-6 gap-y-5 md:grid-cols-3">
            <Fact label="Travellers">{firstNames(b)}</Fact>
            <Fact label="To pay">{amountLabel(b)}</Fact>
            <Fact label="Started" mono>
              {formatStamp(b.createdAt)}
            </Fact>
          </dl>
        </div>
      </section>
      <p className="m-0 text-[14px] leading-normal text-muted">
        Money left your account but this still says pending? Give it a minute; we confirm automatically. Otherwise it comes
        back in 5–7 working days. Questions?{" "}
        {supportPhone ? <a href={supportPhone.href}>{supportPhone.display}</a> : <a href={`mailto:${supportEmail}`}>{supportEmail}</a>}.
      </p>
    </>
  );
}

/** Static split-flap digits for the hold timer; red once it's nearly out. */
function FlapClock({ value, low }: { value: string; low?: boolean }) {
  return (
    <span aria-hidden className="inline-flex gap-1.5">
      {[...value].map((ch, i) =>
        ch === ":" ? (
          <span key={i} className={cn("self-center font-mono text-[36px] font-semibold leading-none", low ? "text-red" : "text-on-board")}>
            :
          </span>
        ) : (
          <span
            key={i}
            className={cn(
              "relative inline-flex h-16 w-11 items-center justify-center rounded-[6px] bg-flap-tile font-mono text-[36px] font-semibold leading-none tabular-nums",
              low ? "text-red" : "text-on-board",
            )}
          >
            {ch}
            <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-board" />
          </span>
        ),
      )}
    </span>
  );
}

/** Leave → back on one route; grey for bookings that won't travel. */
function TripRoute({ booking: b, muted }: { booking: UserBooking; muted?: boolean }) {
  return (
    <StationRoute
      tone={muted ? "muted" : "ink"}
      from={
        <span className="flex flex-col gap-0.5">
          <span className="type-stub text-muted">Leaves</span>
          <span className="font-mono text-[16px] font-medium">{formatTicketDate(b.startDate)}</span>
        </span>
      }
      to={
        <span className="flex flex-col gap-0.5">
          <span className="type-stub text-muted">Back</span>
          <span className="font-mono text-[16px] font-medium">{formatTicketDate(b.endDate)}</span>
        </span>
      }
    />
  );
}


/* ------------------------------------------------------------------ */
/* T13d · expired                                                      */
/* ------------------------------------------------------------------ */

function Expired({ booking: b }: { booking: UserBooking }) {
  const late = b.refundStatus !== null;
  return (
    <>
      <section aria-labelledby="trip-h" className="flex flex-col rounded-ticket bg-card">
        <div className="flex flex-wrap justify-between gap-3 px-5 pt-5 text-[14px] text-muted md:px-7">
          <span>
            <span className="font-mono">{b.code}</span> · started <span className="font-mono">{formatStamp(b.createdAt)}</span>
          </span>
          <span>
            Hold ended <span className="font-mono">{formatStamp(b.expiresAt).split(" · ")[1]}</span>
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-x-10 gap-y-6 p-5 md:p-7">
          <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-3">
            <Badge tone="muted">{late ? "Expired · refund on its way" : "Expired · not paid"}</Badge>
            <h1 id="trip-h" className="m-0 type-h1">
              {b.tripName}
            </h1>
            <p className="m-0 max-w-[52ch] type-body-l text-muted">
              {late
                ? `Your payment came in after the hold ended and the seats had gone, so the full ${amountLabel(b)} is on its way back to you.`
                : `The 10 minutes ran out before payment went through, so the ${b.travelerCount === 1 ? "seat" : "seats"} went back on sale. This booking can’t be paid any more, but a new one takes two taps.`}
            </p>
          </div>
          <div className="flex flex-[0_1_320px] flex-col items-stretch gap-2.5">
            <Link href={rebookHref(b)} className={buttonClasses({ fullWidth: true, className: "h-14 text-[17px]" })}>
              Create a new booking →
            </Link>
            <span className="text-center text-[13px] text-muted">
              Same trip, date &amp; {b.travelerCount === 1 ? "traveller" : "travellers"}
            </span>
          </div>
        </div>
        <div className="flex flex-col gap-5 border-t border-rule px-5 pt-5 pb-6 md:px-7">
          <TripRoute booking={b} muted />
          <dl className="m-0 grid grid-cols-2 gap-x-6 gap-y-5 md:grid-cols-3">
            <Fact label={b.travelerCount === 1 ? "Traveller" : "Travellers"}>{firstNames(b)}</Fact>
            <Fact label="Amount">
              {amountLabel(b)} · {late ? "refunding" : "not paid"}
            </Fact>
            <Fact label="Destination">{b.destinationName}</Fact>
          </dl>
        </div>
      </section>
      <p className="m-0 type-small text-muted">
        Money left your account for this one? It comes back automatically in 5–7 working days. Still missing after that?
        Write to <a href={`mailto:${supportEmail}`}>{supportEmail}</a> and quote {b.code}.
      </p>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Cancelled by the traveller (layout of T13d)                          */
/* ------------------------------------------------------------------ */

function Cancelled({ booking: b }: { booking: UserBooking }) {
  const refund = cancelledRefund(b);
  const amount = money(refund.back, b.currency);
  const story =
    refund.back <= 0
      ? "You cancelled this trip under 7 days before departure, so nothing came back."
      : b.refundStatus === "processed"
        ? `You cancelled this trip and ${amount} went back to ${refund.to}.`
        : `You cancelled this trip. ${amount} is on its way to ${refund.to} and lands in 5–7 working days.`;
  return (
    <>
      <section aria-labelledby="trip-h" className="flex flex-col rounded-ticket bg-card">
        <div className="flex flex-wrap justify-between gap-3 px-5 pt-5 text-[14px] text-muted md:px-7">
          <span>
            <span className="font-mono">{b.code}</span> · booked{" "}
            <span className="font-mono">{formatStamp(b.createdAt).split(" · ")[0]}</span>
          </span>
          {b.cancelledAt && (
            <span>
              Cancelled <span className="font-mono">{formatStamp(b.cancelledAt)}</span>
            </span>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-x-10 gap-y-6 p-5 md:p-7">
          <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-3">
            <Badge tone={VIEW_META.cancelled.tone}>{refund.badge}</Badge>
            <h1 id="trip-h" className="m-0 type-h1 text-muted line-through decoration-2">
              {b.tripName}
            </h1>
            <p className="m-0 max-w-[52ch] type-body-l text-muted">{story}</p>
          </div>
          <div className="flex flex-[0_1_320px] flex-col items-stretch gap-2.5">
            <Link href={`/trips/${b.tripSlug}`} className={buttonClasses({ fullWidth: true, className: "h-14 text-[17px]" })}>
              Find another date →
            </Link>
          </div>
        </div>
        <div className="flex flex-col gap-5 border-t border-rule px-5 pt-5 pb-6 md:px-7">
          <TripRoute booking={b} muted />
          <dl className="m-0 grid grid-cols-2 gap-x-6 gap-y-5 md:grid-cols-3">
            <Fact label={b.travelerCount === 1 ? "Traveller" : "Travellers"}>{firstNames(b)}</Fact>
            <Fact label="Paid · charge">
              {amountLabel(b)} · −{money(Number(b.cancellationFee ?? 0), b.currency)}
            </Fact>
            <Fact label="Refund">
              {refund.headline} · {refund.detail}
            </Fact>
          </dl>
        </div>
      </section>
      <p className="m-0 type-small text-muted">
        Refund not in your account after 7 working days? Write to <a href={`mailto:${supportEmail}`}>{supportEmail}</a> and
        quote {b.code}.
      </p>
    </>
  );
}

function Fact({ label, mono, children }: { label: string; mono?: boolean; children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-1">
      <dt className="type-stub text-muted">{label}</dt>
      <dd className={mono ? "m-0 font-mono text-[15px] font-medium leading-[1.3]" : "m-0 text-[15px] font-semibold leading-[1.35]"}>
        {children}
      </dd>
    </div>
  );
}
