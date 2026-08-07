import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "cream" | "outline" | "ghost-light";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold " +
  "transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] " +
  "hover:-translate-y-0.5 active:translate-y-0 " +
  "disabled:pointer-events-none disabled:opacity-60 whitespace-nowrap";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand text-on-brand shadow-soft hover:bg-brand-hover hover:shadow-lift",
  secondary:
    "bg-secondary-600 text-white shadow-soft hover:bg-secondary-700 hover:shadow-lift",
  cream:
    "bg-cream-400 text-primary-950 shadow-soft hover:bg-cream-300 hover:shadow-lift",
  outline:
    "border border-line-strong bg-transparent text-ink hover:border-brand hover:bg-brand-soft",
  "ghost-light":
    "border border-white/30 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
}

interface ButtonAsLink extends CommonProps {
  href: string;
  type?: never;
  onClick?: never;
  disabled?: never;
}

interface ButtonAsButton extends CommonProps {
  href?: never;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
}

type ButtonProps = ButtonAsLink | ButtonAsButton;

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className);

  if ("href" in props && props.href) {
    return (
      <Link href={props.href} className={classes}>
        {children}
      </Link>
    );
  }

  const { type = "button", onClick, disabled } = props as ButtonAsButton;

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {children}
    </button>
  );
}
