import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";

export type ButtonVariant = "primary" | "quiet";

const base =
  "ui-label inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border px-[18px] transition-colors disabled:cursor-not-allowed disabled:opacity-45";

const variants: Record<ButtonVariant, string> = {
  // The one main action on a screen: the only solid block of colour.
  primary:
    "border-ink-navy bg-ink-navy text-gesso hover:border-ink-navy-hover hover:bg-ink-navy-hover",
  // Low-stakes actions: no surface until hover.
  quiet:
    "border-transparent bg-transparent px-2.5 text-ink-navy hover:border-line",
};

/** Class names for a button of the given variant, plus any extras. */
export function buttonClassName(
  variant: ButtonVariant,
  className = "",
): string {
  return `${base} ${variants[variant]} ${className}`.trim();
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
};

export function Button({
  variant = "primary",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClassName(variant, className)}
      {...props}
    />
  );
}

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: ButtonVariant;
};

/** A link styled as a button, for actions that navigate. */
export function ButtonLink({
  variant = "primary",
  className,
  ...props
}: ButtonLinkProps) {
  return <a className={buttonClassName(variant, className)} {...props} />;
}
