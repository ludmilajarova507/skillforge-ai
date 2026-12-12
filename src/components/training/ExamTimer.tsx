"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";
import { cn } from "@/lib/utils";

interface ExamTimerProps {
  durationSec: number;
  onExpire?: () => void;
}

export function ExamTimer({ durationSec, onExpire }: ExamTimerProps) {
  const [remaining, setRemaining] = useState(durationSec);

  useEffect(() => {
    const id = window.setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          onExpire?.();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [onExpire]);

  const mins = Math.floor(remaining / 60);
  const secs = remaining % 60;
  const isCritical = remaining <= 120;

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-xs font-bold",
        isCritical
          ? "border-[var(--danger)] bg-[var(--danger-soft)] text-[var(--danger)]"
          : "border-[var(--warning)] bg-[var(--warning-soft)] text-[var(--warning)]",
      )}
    >
      <Clock className="h-3.5 w-3.5" />
      <span>
        ЭКЗАМЕН {String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
      </span>
    </div>
  );
}
