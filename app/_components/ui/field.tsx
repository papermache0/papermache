import {
  useId,
  type InputHTMLAttributes,
  type ReactNode,
  type Ref,
  type SelectHTMLAttributes,
} from "react";

/*
 * Form fields: a visible label, the control, then help or error text.
 * The control is described by whichever text is showing, and is marked
 * aria-invalid when there's an error.
 */

// 16 px text on phones: anything smaller makes iOS zoom in on focus.
const controlClassName =
  "h-11 w-full rounded-[8px] border border-fg/12 bg-surface px-3.5 text-[16px] text-fg transition-colors placeholder:text-fg-subtle hover:border-fg/20 focus:border-focus focus:shadow-focus-ring focus:outline-none aria-invalid:border-danger sm:h-10 sm:text-[14px]";

type FieldShellProps = {
  id: string;
  label: string;
  help?: string;
  error?: string;
  optional?: boolean;
  className?: string;
  children: (describedBy: string | undefined) => ReactNode;
};

function FieldShell({
  id,
  label,
  help,
  error,
  optional = false,
  className = "",
  children,
}: FieldShellProps) {
  const messageId = `${id}-message`;
  const message = error ?? help;

  return (
    <div className={`flex min-w-0 flex-col gap-2 ${className}`}>
      <label htmlFor={id} className="text-[13px] font-medium text-fg">
        {label}
        {optional && (
          <span className="font-normal text-fg-muted"> (optional)</span>
        )}
      </label>
      {children(message ? messageId : undefined)}
      {message && (
        <p
          id={messageId}
          className={`text-[13px] leading-[1.45] ${error ? "text-danger" : "text-fg-muted"}`}
        >
          {message}
        </p>
      )}
    </div>
  );
}

type FieldProps = {
  label: string;
  help?: string;
  error?: string;
  optional?: boolean;
  className?: string;
};

type TextFieldProps = FieldProps &
  Omit<InputHTMLAttributes<HTMLInputElement>, "className"> & {
    ref?: Ref<HTMLInputElement>;
  };

export function TextField({
  label,
  help,
  error,
  optional,
  className,
  id,
  ...inputProps
}: TextFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <FieldShell
      id={inputId}
      label={label}
      help={help}
      error={error}
      optional={optional}
      className={className}
    >
      {(describedBy) => (
        <input
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={controlClassName}
          {...inputProps}
        />
      )}
    </FieldShell>
  );
}

type SelectFieldProps = FieldProps &
  Omit<SelectHTMLAttributes<HTMLSelectElement>, "className"> & {
    ref?: Ref<HTMLSelectElement>;
  };

export function SelectField({
  label,
  help,
  error,
  optional,
  className,
  id,
  children,
  ...selectProps
}: SelectFieldProps) {
  const generatedId = useId();
  const selectId = id ?? generatedId;

  return (
    <FieldShell
      id={selectId}
      label={label}
      help={help}
      error={error}
      optional={optional}
      className={className}
    >
      {(describedBy) => (
        <div className="relative">
          <select
            id={selectId}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            className={`${controlClassName} appearance-none pr-9 scheme-light dark:scheme-dark ${selectProps.value === "" ? "text-fg-subtle!" : ""}`}
            {...selectProps}
          >
            {children}
          </select>
          <svg
            aria-hidden="true"
            focusable="false"
            width={16}
            height={16}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-fg-muted"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </div>
      )}
    </FieldShell>
  );
}
