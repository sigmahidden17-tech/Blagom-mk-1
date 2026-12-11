import { useId, type ComponentProps } from "react";
import { cn } from "@/lib/cn";

type FieldProps = ComponentProps<"input"> & {
  label: string;
  error?: string;
  hint?: string;
};

const control =
  "text-body h-[52px] w-full rounded-[14px] border border-border-thin bg-bg-surface px-[18px] text-text-primary placeholder:text-text-secondary focus:border-border-accent focus:outline-none aria-[invalid=true]:border-red-ribbon";

/** Поле з Figma (6:50): підпис + інпут 52 px. */
export function Field({ label, error, hint, className, id, ...props }: FieldProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const describedBy = error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined;
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={inputId} className="text-body-sm text-text-secondary">
        {label}
      </label>
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={control}
        {...props}
      />
      {error ? (
        <p id={`${inputId}-error`} className="text-caption text-red-ribbon">
          {error}
        </p>
      ) : hint ? (
        <p id={`${inputId}-hint`} className="text-caption text-text-secondary">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function TextArea({
  label,
  error,
  className,
  id,
  ...props
}: ComponentProps<"textarea"> & { label: string; error?: string }) {
  const autoId = useId();
  const inputId = id ?? autoId;
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={inputId} className="text-body-sm text-text-secondary">
        {label}
      </label>
      <textarea
        id={inputId}
        aria-invalid={error ? true : undefined}
        className={cn(control, "h-auto min-h-28 py-3.5")}
        {...props}
      />
      {error && <p className="text-caption text-red-ribbon">{error}</p>}
    </div>
  );
}
