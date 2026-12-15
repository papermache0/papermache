import { Icon, type IconName } from "./lucide";

/*
 * The mock app's small controls. They're drawings: a scene or a preview
 * sets their state, and may listen for presses.
 */

/** A secondary button: a soft fill, no border. */
export function Button({
  icon,
  onPress,
  children,
}: {
  icon: IconName;
  onPress?: () => void;
  children: string;
}) {
  return (
    <span
      onClick={onPress}
      className="flex items-center gap-2 rad-8 bg-fg/5 px-3 py-1.5 fs-13 whitespace-nowrap text-fg"
    >
      <Icon name={icon} className="size-4 text-fg-muted" />
      {children}
    </span>
  );
}

export type Option<T extends string> = { value: T; label: string };

/** A button that shows the current choice, and opens a menu to change it. */
export function Select<T extends string>({
  icon,
  options,
  value,
  open,
  onToggle,
  onSelect,
}: {
  icon: IconName;
  options: Option<T>[];
  value: T;
  open: boolean;
  onToggle?: () => void;
  onSelect?: (value: T) => void;
}) {
  return (
    <span className="relative">
      <Button icon={icon} onPress={onToggle}>
        {options.find((o) => o.value === value)?.label ?? value}
      </Button>
      {open && (
        <span className="absolute top-full right-0 z-10 mt-2 flex w-[calc(var(--u)*190)] flex-col rad-12 border border-fg/8 bg-surface p-1.5 shadow-[0_16px_40px_-16px_rgb(0_0_0/0.3)]">
          {options.map((option) => (
            <span
              key={option.value}
              data-option={option.value}
              onClick={() => onSelect?.(option.value)}
              className={`flex items-center justify-between rad-8 px-3 py-2 fs-13 text-fg ${
                option.value === value ? "bg-fg/6" : ""
              }`}
            >
              {option.label}
              {option.value === value && (
                <Icon name="check" className="size-4" />
              )}
            </span>
          ))}
        </span>
      )}
    </span>
  );
}
