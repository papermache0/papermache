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

/**
 * The browser's own select, so its menu looks and works the way the
 * visitor's system does it. Only the closed field is ours: a button beside
 * a title when it has an icon, or else a field as wide as its column. With
 * nothing listening it's a drawing, as a landing scene mustn't hold a
 * control that can be tabbed into.
 */
export function Select<T extends string>({
  icon,
  options,
  value,
  onSelect,
}: {
  icon?: IconName;
  options: Option<T>[];
  value: T;
  onSelect?: (value: T) => void;
}) {
  const look = icon
    ? "h-8 rad-8 bg-fg/5 pr-8 pl-9 fs-13"
    : "h-10 w-full rad-8 border border-fg/12 bg-surface pr-9 pl-3.5 fs-14";
  return (
    <span className={`relative text-fg ${icon ? "inline-flex" : "flex"}`}>
      {icon && (
        <Icon
          name={icon}
          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-fg-muted"
        />
      )}
      {onSelect ? (
        <select
          value={value}
          onChange={(e) => onSelect(e.target.value as T)}
          className={`appearance-none scheme-light dark:scheme-dark ${look}`}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : (
        <span className={`flex items-center whitespace-nowrap ${look}`}>
          {options.find((o) => o.value === value)?.label ?? value}
        </span>
      )}
      <Icon
        name="chevronDown"
        className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-fg-muted"
      />
    </span>
  );
}
