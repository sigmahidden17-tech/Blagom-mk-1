import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

/** Кнопка з Figma (6:34): 4 стилі × 2 розміри, опційна стрілка. */
export type ButtonVariant = "primary" | "dark" | "outline" | "light";
export type ButtonSize = "l" | "m";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-bg-accent text-text-on-dark hover:bg-bg-accent-hover",
  dark: "bg-bg-wood text-text-on-dark hover:bg-dark-wood",
  outline: "border-[1.5px] border-border-strong text-text-primary hover:bg-bg-cream",
  light: "bg-bg-page text-text-primary hover:bg-bg-cream",
};

const sizes: Record<ButtonSize, string> = {
  l: "h-14 px-8",
  m: "h-11 px-[22px]",
};

type Common = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  arrow?: boolean;
  fullWidth?: boolean;
};

export function buttonClasses({
  variant = "primary",
  size = "l",
  fullWidth,
  className,
}: Common & { className?: string }) {
  return cn(
    "text-button inline-flex shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-full transition-colors disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    sizes[size],
    fullWidth && "w-full",
    className,
  );
}

export function Button({
  variant,
  size,
  arrow,
  fullWidth,
  className,
  children,
  type = "button",
  ...props
}: Common & ComponentProps<"button">) {
  return (
    <button
      type={type}
      className={buttonClasses({ variant, size, fullWidth, className })}
      {...props}
    >
      {children}
      {arrow && <Icon name="arrow-right" size={20} />}
    </button>
  );
}

export function ButtonLink({
  variant,
  size,
  arrow,
  fullWidth,
  className,
  children,
  ...props
}: Common & ComponentProps<typeof Link>) {
  return (
    <Link className={buttonClasses({ variant, size, fullWidth, className })} {...props}>
      {children}
      {arrow && <Icon name="arrow-right" size={20} />}
    </Link>
  );
}
