import Link from "next/link";
import type { ReactNode } from "react";
import { SeatBadge } from "@/components/ui/badge";
import type { BoardRow } from "@/features/tours/types";
import { cn } from "@/lib/cn";
import { formatINR } from "@/lib/format";

/*
 * Departure board (night card), one per page max. The next departure's date is
 * shown as split-flap tiles that flip in once on load (static for reduced
 * motion): the site's one signature moment. Rows below: mono dates, trip names,
 * price, and a seat note only when seats run low. Desktop is a five-column
 * table; phones get stacked rows (trip name, then date, price, seats).
 */

const head = "pb-2.5 text-left align-middle font-sans text-[13px] font-medium leading-none text-board-label";
const cell = "border-t border-board-rule py-3.5 align-middle";
const data = "font-mono text-[14px] leading-[1.2] text-on-board md:text-[15px]";

/** One split-flap tile per character; spaces become gaps. */
function FlapText({ text, start = 0, className }: { text: string; start?: number; className?: string }) {
  return (
    <span aria-hidden className={cn("flex gap-1 [perspective:600px] md:gap-[5px]", className)}>
      {[...text].map((ch, i) =>
        ch === " " ? (
          <span key={i} className="w-2 md:w-3" />
        ) : (
          <span
            key={i}
            className="flap-in relative inline-flex h-11 w-[29px] items-center justify-center rounded-[5px] bg-flap-tile font-mono text-[24px] font-semibold text-on-board md:h-16 md:w-11 md:rounded-[6px] md:text-[36px]"
            style={{ animationDelay: `${start + i * 55}ms` }}
          >
            {ch}
            <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-board" />
          </span>
        ),
      )}
    </span>
  );
}

export function DepartureBoard({
  title,
  action,
  rows,
  footnote = "Per person, twin sharing · taxes included",
  className,
}: {
  title: ReactNode;
  /** Usually <TextLink tone="board">All trips</TextLink> */
  action?: ReactNode;
  rows: BoardRow[];
  footnote?: ReactNode;
  className?: string;
}) {
  const next = rows[0];
  return (
    <section
      className={cn(
        "on-board flex flex-col gap-6 rounded-[20px] bg-board px-5 py-6 text-on-board md:gap-9 md:p-12",
        className,
      )}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <h2 className="m-0 type-h2 text-on-board">{title}</h2>
        {action}
      </div>

      {next && (
        <div className="flex flex-col gap-3">
          <span className="text-[14px] text-board-label">Next out</span>
          <p className="sr-only">
            Next out: {next.trip}, {next.date}
          </p>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
            <FlapText text={next.date.toUpperCase()} />
            <Link
              href={next.href}
              className="inline-flex min-h-12 items-center rounded-full bg-on-board px-6 text-[16px] font-semibold text-board no-underline hover:brightness-95 md:ml-auto"
            >
              Grab my seat →
            </Link>
          </div>
          <span className="text-[16px] font-medium text-on-board">{next.trip}</span>
        </div>
      )}

      <div>
        <table className="hidden w-full table-fixed border-collapse md:table">
          {typeof title === "string" && <caption className="sr-only">{title}</caption>}
          <colgroup>
            <col className="w-[140px]" />
            <col />
            <col className="w-[82px]" />
            <col className="w-[120px]" />
            <col className="w-[140px]" />
          </colgroup>
          <thead>
            <tr>
              <th scope="col" className={cn(head, "pr-3")}>Date</th>
              <th scope="col" className={cn(head, "pr-3")}>Trip</th>
              <th scope="col" className={cn(head, "pr-3")}>Days</th>
              <th scope="col" className={cn(head, "pr-3 text-right")}>From</th>
              <th scope="col" className={cn(head, "text-right")}><span className="sr-only">Seats</span></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={`${r.href}-${r.date}`}>
                <td className={cn(cell, data, "pr-3")}>{r.date}</td>
                <th scope="row" className={cn(cell, "pr-3 text-left font-normal")}>
                  <TripLink row={r} />
                </th>
                <td className={cn(cell, "pr-3 text-[15px] text-board-label")}>{r.days.replace("D", " days")}</td>
                <td className={cn(cell, "pr-3 text-right text-[17px] font-semibold")}>{formatINR(r.price)}</td>
                <td className={cn(cell, "text-right")}>
                  <SeatBadge left={r.seatsLeft} className="ml-auto" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <ul className="m-0 flex list-none flex-col p-0 md:hidden">
          {rows.map((r) => (
            <li key={`${r.href}-${r.date}`} className="flex flex-col gap-2 border-t border-board-rule py-3.5">
              <TripLink row={r} />
              <span className="flex items-center gap-3">
                <span className={data}>{r.date}</span>
                <span className="text-[15px] font-semibold">{formatINR(r.price)}</span>
                <span className="ml-auto">
                  <SeatBadge left={r.seatsLeft} />
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
      {footnote && <span className="text-[13px] leading-[1.4] text-board-label">{footnote}</span>}
    </section>
  );
}

function TripLink({ row }: { row: BoardRow }) {
  return (
    <Link
      href={row.href}
      className="text-[16px] font-medium leading-[1.3] text-on-board no-underline hover:text-coral hover:underline md:text-[18px]"
    >
      {row.trip}
    </Link>
  );
}
