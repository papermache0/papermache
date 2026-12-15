import { Doughnut, TitleBar, Tabs } from "./app-window";
import { IconRail } from "./icon-rail";
import { Icon, type IconName } from "./lucide";
import { MockCanvas, glass } from "./primitives";

/*
 * The paper's Data tab: its data room. Five sections (Database, Scripts,
 * Files, Artefacts, Compute) in a frosted bar floating at the foot of the
 * page, with the room's storage beside them. A list down the left holds
 * the open section's items; the main area shows the selected one at full
 * size. No borders or rules: space and soft fills keep things apart.
 */

const SECTIONS: { label: string; icon: IconName }[] = [
  { label: "Database", icon: "database" },
  { label: "Scripts", icon: "code" },
  { label: "Files", icon: "file" },
  { label: "Artefacts", icon: "chart" },
  { label: "Compute", icon: "cpu" },
];

// A paper's tables are spreadsheets, so the list needs only their names.
const TABLES = [
  "soil_cores_2026",
  "soil_cores_2025",
  "plots",
  "districts",
  "weather_daily",
];

// Every row also carries entry_id, added_by, added_at and updated_at,
// hidden until asked for.
const HIDDEN_COLUMNS = 4;

const COLUMNS = [
  "core_id",
  "plot",
  "district",
  "treatment",
  "depth_cm",
  "soc_g_kg",
  "bulk_density",
];

// The first page: 50 of the table's 576 rows, three depths per plot.
const DEPTHS = ["0–10", "10–20", "20–30"];
const DISTRICTS = ["Kakamega", "Bungoma", "Busia"];
const ROWS = Array.from({ length: 50 }, (_, n) => {
  const plot = Math.floor(n / 3) + 1;
  const depth = n % 3;
  const cover = plot % 2 === 1;
  const jitter = ((plot * 7 + depth * 3) % 10) / 10 - 0.5;
  const soc = [18, 14.6, 11.6][depth] + (cover ? 2.2 : 0) + jitter;
  const density =
    [1.22, 1.3, 1.36][depth] - (cover ? 0.04 : 0) + ((plot + depth) % 4) / 100;
  return [
    `C26-${String(n + 1).padStart(4, "0")}`,
    `P${String(plot).padStart(2, "0")}`,
    DISTRICTS[Math.floor((plot - 1) / 6)],
    cover ? "cover" : "control",
    DEPTHS[depth],
    soc.toFixed(1),
    density.toFixed(2),
  ];
});

/** The data room inside the app window, at the window's full 16:10. */
export function DataRoom() {
  return (
    <div className="relative aspect-[1440/900] overflow-hidden bg-surface">
      <MockCanvas width={1440} height={900}>
        <div className="absolute inset-0 flex bg-fg/4 py-1.5 pr-1.5">
          <IconRail />
          <div className="relative flex min-w-0 flex-1 flex-col overflow-hidden rad-14 bg-surface">
            <TitleBar scratchpad />
            <Tabs current="Data" />
            {/* Room to breathe on every side. The page runs on under the
                floating section bar, which stays put as it scrolls. */}
            <div className="flex min-h-0 flex-1 gap-12 px-8 pt-6">
              <SideList />
              <TableView />
            </div>
            <SectionBar />
          </div>
        </div>
      </MockCanvas>
    </div>
  );
}

/** The open section's items: here, the paper's tables by name. */
function SideList() {
  return (
    <aside className="flex w-[calc(var(--u)*200)] flex-none flex-col">
      <div className="flex items-center justify-between pb-3 pl-3">
        <span className="fs-12 font-medium tracking-[0.06em] text-fg-subtle uppercase">
          Tables
        </span>
        <span className="flex gap-3 text-fg-muted">
          <Icon name="search" className="size-4" />
          <Icon name="plus" className="size-4" />
        </span>
      </div>
      <ul className="flex flex-col gap-0.5">
        {TABLES.map((name, i) => (
          <li
            key={name}
            className={`truncate rad-8 px-3 py-2 fs-14 ${
              i === 0 ? "bg-fg/6 text-fg" : "text-fg-muted"
            }`}
          >
            {name}
          </li>
        ))}
      </ul>
    </aside>
  );
}

/** The selected table at full size: its toolbar, rows and pages. */
function TableView() {
  return (
    <section className="flex min-w-0 flex-1 flex-col">
      <header className="flex items-center gap-2 pb-3">
        <p className="min-w-0 flex-1 fs-18 font-medium text-fg">
          soil_cores_2026
        </p>
        <Button icon="eyeOff">{`${HIDDEN_COLUMNS} hidden`}</Button>
        <Button icon="terminal">Query</Button>
        <Button icon="download">Export</Button>
        <Button icon="plus">Add rows</Button>
      </header>
      {/* Columns are equal widths and everything sits left: a column can
          hold any kind of data, so none is treated as numbers. A faint frame, very faint rules between rows and columns, and a
          firmer one under the header, which also has the page's one
          fill that isn't on something you can click. */}
      <div className="min-h-0 flex-1 overflow-hidden">
        <div className="overflow-hidden rad-10 border border-fg/[0.055]">
          <table className="w-full table-fixed border-separate border-spacing-0 fs-13">
            <thead>
              <tr>
                {COLUMNS.map((column) => (
                  <th
                    key={column}
                    className={`border-b border-fg/[0.07] bg-fg/[0.02] px-3 py-2.5 fs-14 font-medium text-fg-muted text-left [&+th]:border-l [&+th]:border-l-fg/[0.03]`}
                  >
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, i) => (
                    <td
                      key={i}
                      className={`border-b border-fg/[0.03] px-3 py-2 [tr:last-child>&]:border-b-0 text-fg/85 [&+td]:border-l [&+td]:border-l-fg/[0.03]`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Pages of 50 rows, at the table's foot on the right: below the
          fold until you scroll to it. */}
        <footer className="flex items-center justify-end gap-3 pt-4 fs-13 text-fg-muted">
          <span className="tabular-nums">Showing 1–50 of 576</span>
          <span className="flex gap-1">
            <span className="flex size-8 items-center justify-center rad-8 bg-fg/4 text-fg-subtle">
              <Icon name="chevronLeft" className="size-4" />
            </span>
            <span className="flex size-8 items-center justify-center rad-8 bg-fg/5 text-fg">
              <Icon name="chevronRight" className="size-4" />
            </span>
          </span>
        </footer>
      </div>
    </section>
  );
}

/** A secondary button: a soft fill, no border. */
function Button({ icon, children }: { icon: IconName; children: string }) {
  return (
    <span className="flex items-center gap-2 rad-8 bg-fg/5 px-3 py-1.5 fs-13 text-fg">
      <Icon name={icon} className="size-4 text-fg-muted" />
      {children}
    </span>
  );
}

/**
 * The room's five sections, in a bar of frosted glass floating at the foot
 * of the page, like the name pills, with the room's storage on the right:
 * it's the whole room's, not any one section's.
 */
function SectionBar() {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center">
      <nav
        className={`${glass} flex items-center gap-1 rad-16 bg-[rgb(255_255_255/0.55)] p-1.5 dark:bg-[rgb(255_255_255/0.08)]`}
      >
        {SECTIONS.map((section, i) => (
          <span
            key={section.label}
            className={`flex items-center gap-2 rad-10 px-4 py-2 fs-13 ${
              i === 0 ? "bg-fg/8 text-fg" : "text-fg-muted"
            }`}
          >
            <Icon name={section.icon} className="size-4.5" />
            {section.label}
          </span>
        ))}
        <span className="ml-3 flex items-center gap-2 pr-4 fs-13 text-fg-muted">
          <Doughnut used={0.32} className="size-4.5" />
          <span className="tabular-nums">3.2/10 GB used</span>
        </span>
      </nav>
    </div>
  );
}
