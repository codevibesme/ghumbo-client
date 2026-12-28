import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Quiet panel: round icon, condensed title, line of copy, one action. */
export function EmptyState({
  icon,
  title,
  children,
  action,
  className,
}: {
  icon: ReactNode;
  title: ReactNode;
  children?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-3.5 rounded-ticket bg-sunk px-6 py-12 text-center",
        className,
      )}
    >
      <span className="inline-flex size-14 items-center justify-center rounded-full bg-card text-ink">
        {icon}
      </span>
      <h3 className="m-0 type-h2">{title}</h3>
      {children && <p className="m-0 max-w-[48ch] type-body text-muted">{children}</p>}
      {action}
    </div>
  );
}
