import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/*
 * The route-line motif from the Route g logo: open stops joined by a solid line,
 * ending at a red stop. Use it only where it means a journey: trip cards, the
 * pass, itineraries and step lists. "night" is for the board / dark cards,
 * "muted" for cancelled or expired trips (grey line, grey last stop).
 */

export type RouteTone = "ink" | "night" | "muted";

const toneVars: Record<RouteTone, { line: string; end: string; label: string; ground: string }> = {
  ink: { line: "var(--g-ink)", end: "var(--g-red)", label: "text-muted", ground: "var(--g-card)" },
  night: { line: "var(--g-on-board)", end: "var(--g-coral)", label: "text-board-label", ground: "var(--g-board)" },
  muted: { line: "var(--g-dash-muted)", end: "var(--g-dash-muted)", label: "text-muted", ground: "var(--g-card)" },
};

function Stop({ tone, last, size = 10, ground }: { tone: RouteTone; last?: boolean; size?: number; ground?: string }) {
  const t = toneVars[tone];
  const s = last ? size + 4 : size;
  return (
    <span
      aria-hidden
      className="shrink-0 rounded-full"
      style={
        last
          ? { width: s, height: s, background: t.end }
          : { width: s, height: s, background: ground ?? t.ground, boxShadow: `inset 0 0 0 ${size > 12 ? 4 : 3}px ${t.line}` }
      }
    />
  );
}

/** A strip of stops with their names underneath: first left, last right. */
export function RouteLine({
  stops,
  tone = "ink",
  ground,
  labels = true,
  className,
}: {
  stops: string[];
  tone?: RouteTone;
  /** Fill of the open stops; match the surface behind the strip. */
  ground?: string;
  labels?: boolean;
  className?: string;
}) {
  const t = toneVars[tone];
  return (
    <div role="img" aria-label={`Route: ${stops.join(", ")}`} className={cn("flex flex-col gap-1.5", className)}>
      <div aria-hidden className="flex items-center">
        {stops.map((stop, i) => (
          <span key={`${stop}-${i}`} className="contents">
            {i > 0 && <span className="h-[3px] min-w-3 flex-1" style={{ background: t.line }} />}
            <Stop tone={tone} last={i === stops.length - 1} ground={ground} />
          </span>
        ))}
      </div>
      {labels && (
        <div
          aria-hidden
          className={cn("grid gap-2 text-[13px] leading-[1.25]", t.label)}
          style={{ gridTemplateColumns: `repeat(${stops.length}, minmax(0, 1fr))` }}
        >
          {stops.map((stop, i) => (
            <span
              key={`${stop}-${i}`}
              className={cn(
                "min-w-0",
                i === 0 ? "text-left" : i === stops.length - 1 ? "text-right" : "text-center",
              )}
            >
              {stop}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

/** Two stations either end of a line, as on the pass: "Howrah ○——● Vizag". */
export function StationRoute({
  from,
  to,
  tone = "ink",
  ground,
  className,
}: {
  from: ReactNode;
  to: ReactNode;
  tone?: RouteTone;
  ground?: string;
  className?: string;
}) {
  const t = toneVars[tone];
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <span className="min-w-0 shrink-0">{from}</span>
      <span aria-hidden className="flex min-w-10 flex-1 items-center">
        <Stop tone={tone} ground={ground} />
        <span className="h-[3px] flex-1" style={{ background: t.line }} />
        <Stop tone={tone} last />
      </span>
      <span className="min-w-0 shrink-0 text-right">{to}</span>
    </div>
  );
}

/** Step lists as a route: horizontal from 720px (labels above), vertical on phones. */
export function RouteSteps({ steps, className }: { steps: string[]; className?: string }) {
  const t = toneVars.ink;
  return (
    <div role="img" aria-label={steps.join(" ")} className={cn("flex flex-col gap-3", className)}>
      {/* Desktop */}
      <div aria-hidden className="hidden flex-col gap-3 md:flex">
        <div
          className="grid text-[20px] font-semibold leading-tight"
          style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}
        >
          {steps.map((s, i) => (
            <span key={s} className={cn(i === steps.length - 1 && steps.length > 1 && "text-right")}>
              {s}
            </span>
          ))}
        </div>
        <div className="flex items-center">
          {steps.map((s, i) => (
            <span key={s} className="contents">
              {i > 0 && <span className="h-1.5 flex-1" style={{ background: t.line }} />}
              <Stop tone="ink" size={14} last={i === steps.length - 1} ground="var(--g-stock)" />
            </span>
          ))}
        </div>
      </div>
      {/* Phone */}
      <ol aria-hidden className="m-0 flex list-none flex-col p-0 md:hidden">
        {steps.map((s, i) => {
          const last = i === steps.length - 1;
          return (
            <li key={s} className="relative flex items-center gap-4 pb-4 last:pb-0">
              {!last && <span className="absolute top-3 bottom-0 left-[6px] w-[3px]" style={{ background: t.line }} />}
              <span className="relative flex w-[15px] justify-center">
                <Stop tone="ink" size={12} last={last} ground="var(--g-stock)" />
              </span>
              <span className="text-[19px] font-semibold leading-tight">{s}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/**
 * Itineraries and timelines: a vertical spine on the left, one stop per item,
 * the last one red. Pass the rows as children of <RouteSpineItem>.
 */
export function RouteSpine({ children, className }: { children: ReactNode; className?: string }) {
  return <ol className={cn("m-0 flex list-none flex-col p-0", className)}>{children}</ol>;
}

export function RouteSpineItem({
  last,
  tone = "ink",
  ground = "var(--g-stock)",
  children,
  className,
}: {
  last?: boolean;
  tone?: RouteTone;
  ground?: string;
  children: ReactNode;
  className?: string;
}) {
  const t = toneVars[tone];
  return (
    <li className={cn("relative grid grid-cols-[18px_minmax(0,1fr)] gap-x-4 pb-6 last:pb-0", className)}>
      {!last && <span aria-hidden className="absolute top-2 bottom-0 left-[7.5px] w-[3px]" style={{ background: t.line }} />}
      <span className="relative flex justify-center pt-[5px]">
        <Stop tone={tone} size={12} last={last} ground={ground} />
      </span>
      <div className="min-w-0">{children}</div>
    </li>
  );
}
