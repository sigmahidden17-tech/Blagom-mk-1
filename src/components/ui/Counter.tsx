"use client";

import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

type CounterProps = {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  className?: string;
  label?: string;
};

/** Лічильник кількості з Figma (6:44). */
export function Counter({ value, onChange, min = 1, max = 99, className, label = "Кількість" }: CounterProps) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "inline-flex h-11 w-[120px] items-center justify-between rounded-full border border-border-strong px-3",
        className,
      )}
    >
      <button
        type="button"
        aria-label="Зменшити"
        disabled={value <= min}
        onClick={() => onChange(Math.max(min, value - 1))}
        className="rounded-full p-0.5 disabled:opacity-30"
      >
        <Icon name="minus" size={18} />
      </button>
      <span className="text-body-medium tabular-nums" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        aria-label="Збільшити"
        disabled={value >= max}
        onClick={() => onChange(Math.min(max, value + 1))}
        className="rounded-full p-0.5 disabled:opacity-30"
      >
        <Icon name="plus" size={18} />
      </button>
    </div>
  );
}
