import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

/** Чіп-фільтр із Figma (6:35/6:37): звичайний або активний. */
export function Chip({
  active,
  className,
  type = "button",
  ...props
}: ComponentProps<"button"> & { active?: boolean }) {
  return (
    <button
      type={type}
      aria-pressed={active}
      className={cn(
        "text-nav inline-flex items-center whitespace-nowrap rounded-full px-[18px] py-2.5 transition-colors",
        active
          ? "bg-bg-wood text-text-on-dark"
          : "border border-border-thin text-text-primary hover:border-border-strong",
        className,
      )}
      {...props}
    />
  );
}

/** Бейдж (6:39) і стрічка (6:41): маленькі мітки на картках. */
export function Badge({
  tone = "light",
  className,
  ...props
}: ComponentProps<"span"> & { tone?: "light" | "ribbon" }) {
  return (
    <span
      className={cn(
        "text-label inline-flex items-center rounded-full px-3 py-1.5",
        tone === "ribbon" ? "bg-bg-ribbon text-text-on-dark" : "bg-bg-page text-text-accent",
        className,
      )}
      {...props}
    />
  );
}
