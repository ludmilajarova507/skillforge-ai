import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

type BadgeTone = "neutral" | "accent" | "success" | "warning" | "danger";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
}

const toneStyles: Record<BadgeTone, string> = {
  neutral:
    "border-[var(--border-default)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]",
  accent:
    "border-transparent bg-[var(--accent-soft)] text-[var(--accent-primary)]",
  success:
    "border-transparent bg-[var(--success-soft)] text-[var(--success)]",
  warning:
    "border-transparent bg-[var(--warning-soft)] text-[var(--warning)]",
  danger:
    "border-transparent bg-[var(--danger-soft)] text-[var(--danger)]",
};

export function Badge({
  tone = "neutral",
  className,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-semibold tracking-tight",
        toneStyles[tone],
        className,
      )}
      {...props}
    />
  );
}
