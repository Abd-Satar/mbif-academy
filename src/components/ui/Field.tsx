"use client";

import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

const controlClasses =
  "w-full rounded-xl border bg-card px-4 py-3 text-sm text-ink " +
  "transition-colors duration-200 placeholder:text-ink/40 " +
  "focus:outline-none focus:ring-4 focus:ring-brand-soft";

interface FieldProps {
  label: string;
  name: string;
  error?: string;
  required?: boolean;
  className?: string;
  children: (props: {
    id: string;
    name: string;
    className: string;
    "aria-invalid": boolean | undefined;
    "aria-describedby": string | undefined;
    suppressHydrationWarning: true;
  }) => React.ReactNode;
}

export function Field({
  label,
  name,
  error,
  required,
  className,
  children,
}: FieldProps) {
  const id = `field-${name}`;
  const errorId = `${id}-error`;

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        {label}
        {required && (
          <span className="ml-1 text-secondary-600 dark:text-secondary-300" aria-hidden="true">
            *
          </span>
        )}
      </label>

      {children({
        id,
        name,
        className: cn(
          controlClasses,
          error
            ? "border-secondary-500 focus:ring-secondary-100 dark:focus:ring-secondary-950"
            : "border-line-strong focus:border-primary-500",
        ),
        "aria-invalid": error ? true : undefined,
        "aria-describedby": error ? errorId : undefined,
        // Password managers, Grammarly and similar extensions stamp their own
        // attributes onto form controls before React hydrates, which React
        // reports as a mismatch. This covers the control's own attributes
        // only — a genuine mismatch in its children is still reported.
        suppressHydrationWarning: true,
      })}

      <AnimatePresence>
        {error && (
          <motion.p
            id={errorId}
            role="alert"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="text-xs font-medium text-secondary-600 dark:text-secondary-300"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

interface CheckboxFieldProps {
  name: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}

export function CheckboxField({
  name,
  checked,
  onChange,
  error,
  required,
  children,
}: CheckboxFieldProps) {
  const id = `field-${name}`;
  const errorId = `${id}-error`;

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-start gap-3">
        <input
          id={id}
          name={name}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          suppressHydrationWarning
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className="mt-0.5 h-[1.15rem] w-[1.15rem] shrink-0 accent-primary-700"
        />
        <label htmlFor={id} className="text-sm leading-relaxed text-ink/75">
          {children}
          {required && (
            <span className="ml-1 text-secondary-600 dark:text-secondary-300" aria-hidden="true">
              *
            </span>
          )}
        </label>
      </div>

      <AnimatePresence>
        {error && (
          <motion.p
            id={errorId}
            role="alert"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="text-xs font-medium text-secondary-600 dark:text-secondary-300"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FormStatus({
  status,
  message,
}: {
  status: "idle" | "submitting" | "success" | "error";
  message: string;
}) {
  const visible = status === "success" || status === "error";

  return (
    <AnimatePresence>
      {visible && (
        <motion.p
          role="status"
          tabIndex={-1}
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className={cn(
            "mt-6 rounded-xl border px-4 py-3.5 text-sm font-medium",
            status === "success"
              ? "border-line-strong bg-brand-soft text-ink"
              : "border-secondary-200 bg-secondary-50 text-secondary-700 dark:border-secondary-800 dark:bg-secondary-950/60 dark:text-secondary-200",
          )}
        >
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}
