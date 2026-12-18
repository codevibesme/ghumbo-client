"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { ToggleGroup } from "radix-ui";
import { cn } from "@/lib/cn";
import { type ThemeChoice, setTheme, useTheme } from "./theme-store";

const options = [
  { value: "system", label: "System", Icon: Monitor },
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark", label: "Dark", Icon: Moon },
] as const;

/** Segmented System / Light / Dark switch. Mono caps like the filter chips. */
export function ThemeToggle({ tone = "default", className }: { tone?: "default" | "board"; className?: string }) {
  const theme = useTheme();
  const board = tone === "board";
  return (
    <ToggleGroup.Root
      type="single"
      value={theme}
      onValueChange={(v) => v && setTheme(v as ThemeChoice)}
      aria-label="Colour theme"
      className={cn(
        "inline-flex h-11 gap-1 rounded-full p-1",
        board ? "bg-on-board/10" : "bg-sunk",
        className,
      )}
    >
      {options.map(({ value, label, Icon }) => (
        <ToggleGroup.Item
          key={value}
          value={value}
          className={cn(
            "inline-flex cursor-pointer items-center gap-2 rounded-full px-3 text-[14px] font-medium",
            "focus-visible:-outline-offset-4",
            board
              ? "text-on-board data-[state=on]:bg-on-board data-[state=on]:text-board"
              : "text-ink data-[state=on]:bg-card data-[state=on]:font-semibold",
          )}
        >
          <Icon size={16} aria-hidden />
          {label}
        </ToggleGroup.Item>
      ))}
    </ToggleGroup.Root>
  );
}
