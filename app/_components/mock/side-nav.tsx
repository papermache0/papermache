import { Icon } from "./lucide";

// The paper's settings. The organisation's are under Manage, in the sidebar.
const SETTINGS = [
  "General",
  "Contributors",
  "Publishing",
  "Compute",
  "Integrations",
] as const;

/** The views in the paper's Settings tab. */
export function SettingsNav({
  current,
}: {
  current: (typeof SETTINGS)[number];
}) {
  return (
    <SideNav title="Settings" items={SETTINGS} current={current} width={140} />
  );
}

/**
 * The list down the left of a tab. The open item is told by its weight, its
 * colour and a dot, so it needs no fill.
 */
export function SideNav({
  title,
  items,
  current,
  editable = false,
  width = 200,
}: {
  title: string;
  items: readonly string[];
  current: string;
  /** Whether items can be added, and so grow enough to need searching. */
  editable?: boolean;
  /** In design pixels. */
  width?: number;
}) {
  return (
    <aside
      className="flex flex-none flex-col"
      style={{ width: `calc(var(--u) * ${width})` }}
    >
      <div className="flex items-center justify-between">
        <span className="fs-12 font-medium tracking-[0.06em] text-fg-subtle uppercase">
          {title}
        </span>
        {editable && (
          <span className="flex gap-3 text-fg-muted">
            <Icon name="search" className="size-4" />
            <Icon name="plus" className="size-4" />
          </span>
        )}
      </div>
      <ul className="mt-3 flex flex-col">
        {items.map((name) => (
          <li
            key={name}
            className={`relative flex h-9 items-center fs-14 ${
              name === current ? "font-semibold text-fg" : "text-fg-muted"
            }`}
          >
            {/* In the margin, so the names stay in line. */}
            {name === current && (
              <span className="absolute -left-3.5 size-1.5 rounded-full bg-fg" />
            )}
            <span className="truncate">{name}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}
