"use client";

import { Timer } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { useNow } from "../hooks";
import { clock, secondsLeft } from "../lib";

/** Static split-flap digits ("06:52"): bg-flap-tile tiles with a split bar, no animation. */
function FlapClock({ value }: { value: string }) {
  return (
    <span aria-hidden className="inline-flex gap-1 align-middle">
      {[...value].map((ch, i) =>
        ch === ":" ? (
          <span key={i} className="self-center font-mono text-[22px] font-semibold leading-none text-on-board">
            :
          </span>
        ) : (
          <span
            key={i}
            className="relative inline-flex h-10 w-[28px] items-center justify-center rounded-[5px] bg-flap-tile font-mono text-[22px] font-semibold leading-none text-on-board tabular-nums md:h-11 md:w-[30px] md:text-[24px]"
          >
            {ch}
            <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-board" />
          </span>
        ),
      )}
    </span>
  );
}

/** The night strip: "Your seats are held for 06:52" in split-flap digits, with a line after it. */
export function HoldBanner({ expiresAt, children, className }: { expiresAt: string; children?: ReactNode; className?: string }) {
  const now = useNow();
  const left = now === null ? null : secondsLeft(expiresAt, now);
  const value = left === null ? "--:--" : clock(left);
  return (
    <div
      className={cn(
        "on-board flex flex-wrap items-center gap-x-4 gap-y-2 rounded-ticket bg-board px-4 py-3.5 text-on-board md:px-5 md:py-4",
        className,
      )}
    >
      <Timer size={24} strokeWidth={2} aria-hidden className="shrink-0" />
      <span role="timer" aria-live="off" className="flex flex-wrap items-center gap-3 text-[17px] font-bold leading-[1.3] md:text-[18px]">
        Your seats are held for <span className="sr-only">{value}</span>
        <FlapClock value={value} />
      </span>
      {children && <span className="text-[15px] leading-[1.4] text-board-label">{children}</span>}
    </div>
  );
}

/** Just the clock, for cards and stubs: "06:52". */
export function HoldClock({ expiresAt, className }: { expiresAt: string; className?: string }) {
  const now = useNow();
  return (
    <span role="timer" aria-live="off" className={cn("font-mono font-bold tabular-nums", className)}>
      {now === null ? "--:--" : clock(secondsLeft(expiresAt, now))}
    </span>
  );
}
