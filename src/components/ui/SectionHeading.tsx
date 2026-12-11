import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Надзаголовок-мітка + заголовок секції + опційний підзаголовок. */
export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  tone = "light",
  as: Tag = "h2",
  className,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-3", align === "center" && "items-center text-center", className)}>
      {eyebrow && (
        <p className={cn("text-label", tone === "dark" ? "text-text-honey" : "text-text-accent")}>{eyebrow}</p>
      )}
      <Tag className={cn(Tag === "h1" ? "text-h1" : "text-h2", "text-balance")}>{title}</Tag>
      {lead && (
        <p
          className={cn(
            "text-body max-w-[560px] text-pretty",
            tone === "dark" ? "text-text-on-dark/80" : "text-text-secondary",
          )}
        >
          {lead}
        </p>
      )}
    </div>
  );
}
