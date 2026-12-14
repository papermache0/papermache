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

const controlClassName =
  "h-12 w-full rounded-[10px] border border-line bg-sunken px-4 text-[15px] text-fg transition-colors placeholder:text-fg-subtle hover:border-line-strong focus:border-focus focus:bg-surface focus:shadow-focus-ring focus:outline-none aria-invalid:border-danger";

type FieldShellProps = {
  id: string;
  label: string;
  help?: string;
  error?: string;
  className?: string;
  children: (describedBy: string | undefined) => ReactNode;
};

function FieldShell({
  id,
  label,
  help,
  error,
  className = "",
  children,
}: FieldShellProps) {
  const messageId = `${id}-message`;
  const message = error ?? help;

  return (
    <div className={`flex min-w-0 flex-col gap-2 ${className}`}>
      <label htmlFor={id} className="text-[13px] font-medium text-fg">
        {label}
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
      className={className}
    >
      {(describedBy) => (
        <div className="relative">
          <select
            id={selectId}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            className={`${controlClassName} appearance-none pr-10`}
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
            className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-fg-muted"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </div>
      )}
    </FieldShell>
  );
}
