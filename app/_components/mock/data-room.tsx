import type { ReactNode, Ref } from "react";
import { Doughnut, TitleBar, Tabs } from "./app-window";
import { IconRail } from "./icon-rail";
import { Icon, type IconName } from "./lucide";
import { MockCanvas, glass } from "./primitives";

/*
 * The paper's Data tab: its data room. Four sections (Database, Scripts,
 * Files, Artefacts) in a frosted bar floating at the foot of the page,
 * with the room's storage beside them. A list down the left holds the
 * open section's items; the main area shows the selected one at full
 * size. Fills mark only what you can click; faint rules do the rest.
 *
 * Compute is a setting, so it lives in the paper's settings under More;
 * a script's run button can switch machine for that run.
 */

export type Section = "Database" | "Scripts" | "Files" | "Artefacts";
export type RunState = "idle" | "running" | "done";

/** What the room shows: the open section, and the script's run controls. */
export type RoomState = {
  section: Section;
  /** The script, already rendered as a code block (it renders on the server). */
  code: ReactNode;
  machine?: string;
  menuOpen?: boolean;
  run?: RunState;
};

const SECTIONS: { label: Section; icon: IconName }[] = [
  { label: "Database", icon: "database" },
  { label: "Scripts", icon: "code" },
  { label: "Files", icon: "file" },
  { label: "Artefacts", icon: "chart" },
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
const DEPTHS = ["0-10", "10-20", "20-30"];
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

/** A still of the app at its full 16:10. */
function Frame({ children }: { children: ReactNode }) {
  return (
    <div className="relative aspect-[1440/900] overflow-hidden bg-surface">
      <MockCanvas width={1440} height={900}>
        {children}
      </MockCanvas>
    </div>
  );
}

/**
 * The app itself, open on one of the paper's tabs: the sidebar, the
 * header and tabs, then the tab's page. `worldRef` and `overlay` let an
 * animated scene find things in it and draw its pointer over it.
 */
function AppWorld({
  tab,
  worldRef,
  overlay,
  children,
}: {
  tab: string;
  worldRef?: Ref<HTMLDivElement>;
  overlay?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div ref={worldRef} className="absolute inset-0 flex bg-fg/4 py-1.5 pr-1.5">
      <IconRail />
      <div className="relative flex min-w-0 flex-1 flex-col overflow-hidden rad-14 bg-surface">
        <TitleBar scratchpad />
        <Tabs current={tab} />
        {children}
      </div>
      {overlay}
    </div>
  );
}

/** The paper's Data tab, as a still. */
export function DataRoom(state: RoomState) {
  return (
    <Frame>
      <DataRoomWorld {...state} />
    </Frame>
  );
}

/** The paper's Data tab: its data room, open on one section. */
export function DataRoomWorld({
  section,
  code,
  machine = "Standard",
  menuOpen = false,
  run = "idle",
  worldRef,
  overlay,
}: RoomState & { worldRef?: Ref<HTMLDivElement>; overlay?: ReactNode }) {
  return (
    <AppWorld tab="Data" worldRef={worldRef} overlay={overlay}>
      {/* Room to breathe on every side. The page runs on under the
          floating section bar, which stays put as it scrolls. */}
      <div className="flex min-h-0 flex-1 gap-14 px-14 pt-6">
        {section === "Scripts" ? (
          <>
            <SideList title="Scripts" items={SCRIPTS} />
            {/* The list keeps its place; the script, narrower than a
                table, sits centred in the space beside it. */}
            <div className="flex min-w-0 flex-1 justify-center">
              <ScriptView
                code={code}
                machine={machine}
                menuOpen={menuOpen}
                run={run}
              />
            </div>
          </>
        ) : section === "Artefacts" ? (
          <>
            <SideList title="Artefacts" items={ARTEFACTS} />
            <div className="flex min-w-0 flex-1 justify-center">
              <ArtefactView />
            </div>
          </>
        ) : (
          <>
            <SideList title="Tables" items={TABLES} />
            <TableView />
          </>
        )}
      </div>
      <SectionBar current={section} />
    </AppWorld>
  );
}

/**
 * The paper's settings, under More, open on Compute: the machine its
 * scripts run on unless a run picks another.
 */
export function ComputeSettings() {
  return (
    <Frame>
      <AppWorld tab="More">
        <div className="flex min-h-0 flex-1 gap-12 px-8 pt-6">
          <SideList
            title="Settings"
            items={SETTINGS}
            selected={2}
            add={false}
          />
          <MachineView />
        </div>
      </AppWorld>
    </Frame>
  );
}

/** A list of items by name, with the open one filled. */
function SideList({
  title,
  items,
  selected = 0,
  add = true,
}: {
  title: string;
  items: string[];
  selected?: number;
  add?: boolean;
}) {
  return (
    <aside className="flex w-[calc(var(--u)*200)] flex-none flex-col">
      <div className="flex items-center justify-between pb-3 pl-3">
        <span className="fs-12 font-medium tracking-[0.06em] text-fg-subtle uppercase">
          {title}
        </span>
        {add && (
          <span className="flex gap-3 text-fg-muted">
            <Icon name="search" className="size-4" />
            <Icon name="plus" className="size-4" />
          </span>
        )}
      </div>
      <ul className="flex flex-col gap-0.5">
        {items.map((name, i) => (
          <li
            key={i}
            className={`truncate rad-8 px-3 py-2 fs-14 ${
              i === selected ? "bg-fg/6 text-fg" : "text-fg-muted"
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
      <div data-focus="table" className="min-h-0 flex-1 overflow-hidden">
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
function SectionBar({ current }: { current: Section }) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center">
      <nav
        className={`${glass} flex items-center gap-1 rad-16 bg-[rgb(255_255_255/0.55)] p-1.5 dark:bg-[rgb(255_255_255/0.08)]`}
      >
        {SECTIONS.map((section) => (
          <span
            key={section.label}
            data-section={section.label}
            className={`flex items-center gap-2 rad-10 px-4 py-2 fs-13 ${
              section.label === current ? "bg-fg/8 text-fg" : "text-fg-muted"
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

/* Compute ---------------------------------------------------------------- */

// The paper's settings, under More.
const SETTINGS = ["General", "Contributors", "Compute", "Publishing"];

// From small to large. Each estimate is for the same reference task, so
// the options compare: a bigger machine costs more a minute but can finish
// sooner, and the estimated cost shows when that pays.
const MACHINES = [
  {
    name: "Small",
    specs: "2 CPU cores, 8 GB memory",
    rate: "$0.002",
    time: "42 min",
    cost: "$0.08",
  },
  {
    name: "Standard",
    specs: "8 CPU cores, 32 GB memory",
    rate: "$0.007",
    time: "11 min",
    cost: "$0.08",
    recommended: true,
  },
  {
    name: "Large",
    specs: "32 CPU cores, 128 GB memory",
    rate: "$0.027",
    time: "4 min",
    cost: "$0.11",
  },
  {
    name: "High memory",
    specs: "16 CPU cores, 256 GB memory",
    rate: "$0.030",
    time: "7 min",
    cost: "$0.21",
  },
  {
    name: "GPU",
    specs: "1 GPU with 24 GB, 8 CPU cores, 32 GB memory",
    rate: "$0.016",
    time: "11 min",
    cost: "$0.18",
    note: "No faster for this task",
  },
];

const GRID =
  "grid grid-cols-[calc(var(--u)*36)_1fr_calc(var(--u)*150)_calc(var(--u)*130)_calc(var(--u)*130)] items-center";

/**
 * The machines the paper's scripts can run on, one recommended and chosen
 * as the default. Each shows its price a minute and what the reference
 * task would take and cost on it.
 */
function MachineView() {
  return (
    <section className="flex min-w-0 flex-1 flex-col">
      <header className="flex items-center gap-2 pb-3">
        <p className="min-w-0 flex-1 fs-18 font-medium text-fg">
          Default machine
        </p>
        <span className="fs-13 text-fg-muted">$24.60 of credit left</span>
      </header>
      <p className="max-w-[60ch] fs-13 leading-[1.6] text-fg-muted">
        Scripts run on this machine unless you pick another for a run. Estimates
        are for a reference task: 10,000 bootstrap resamples over 100,000 rows.
      </p>
      <div
        className={`${GRID} mt-6 px-4 pb-2 fs-13 font-medium text-fg-subtle`}
      >
        <span />
        <span>Machine</span>
        <span>Price a minute</span>
        <span>Est. time</span>
        <span>Est. cost</span>
      </div>
      <ul className="flex flex-col gap-2">
        {MACHINES.map((machine) => {
          const selected = machine.recommended;
          return (
            <li
              key={machine.name}
              className={`${GRID} rad-12 border px-4 py-3.5 fs-14 ${
                selected
                  ? "border-fg/20 bg-fg/[0.04]"
                  : "border-fg/[0.06] bg-fg/[0.015]"
              }`}
            >
              <span
                className={`flex size-4.5 items-center justify-center rounded-full border-2 ${
                  selected ? "border-fg" : "border-fg/25"
                }`}
              >
                {selected && <span className="size-2 rounded-full bg-fg" />}
              </span>
              <span className="min-w-0">
                <span className="flex items-center gap-2">
                  <span className="font-medium text-fg">{machine.name}</span>
                  {machine.recommended && (
                    <span className="rounded-full bg-tissue-teal/25 px-2 py-0.5 fs-11 font-medium text-fg">
                      Recommended
                    </span>
                  )}
                </span>
                <span className="mt-0.5 block fs-13 text-fg-muted">
                  {machine.specs}
                </span>
              </span>
              <span className="text-fg/85">{machine.rate}</span>
              <span className="text-fg/85">
                {machine.time}
                {machine.note && (
                  <span className="block fs-12 text-fg-subtle">
                    {machine.note}
                  </span>
                )}
              </span>
              <span className="text-fg/85">{machine.cost}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/* Scripts ---------------------------------------------------------------- */

const SCRIPTS = [
  "bootstrap_ci.py",
  "clean_cores.py",
  "fit_depth_model.py",
  "plot_depth_profile.py",
];

// The script, long enough to run past the fold.
export const SCRIPT_CODE = `"""Bootstrap confidence intervals for the cover crop effect on soil
carbon, by depth, from paired plots in the 2026 cores."""

import numpy as np
import pandas as pd

RESAMPLES = 10_000
SEED = 2026
DEPTHS = ["0-10", "10-20", "20-30"]

# Paired plots: cover crop against control, by depth.
cores = query("SELECT * FROM soil_cores_2026")
plots = query("SELECT plot, district, pair_id FROM plots")
cores = cores.merge(plots, on="plot")

def carbon_stock(frame):
    """Soil carbon stock in t C/ha for each core."""
    thickness = frame["depth_cm"].map({d: 10 for d in DEPTHS})
    return frame["bulk_density"] * frame["soc_g_kg"] * thickness * 0.1

cores["stock"] = carbon_stock(cores)

def gain(sample):
    """Mean stock under cover crop minus control, for each depth."""
    means = sample.groupby(["depth_cm", "treatment"])["stock"].mean()
    by_depth = means.unstack()
    return by_depth["cover"] - by_depth["control"]

rng = np.random.default_rng(SEED)
pairs = cores["pair_id"].unique()
by_pair = cores.set_index("pair_id")

draws = []
for _ in range(RESAMPLES):
    picked = rng.choice(pairs, size=len(pairs), replace=True)
    sample = by_pair.loc[picked].reset_index()
    draws.append(gain(sample))

draws = pd.DataFrame(draws)[DEPTHS]
summary = pd.DataFrame({
    "gain": gain(cores)[DEPTHS],
    "low": draws.quantile(0.025),
    "high": draws.quantile(0.975),
})
summary["holds"] = summary["low"] > 0

summary.to_csv("ci_by_depth.csv")
print(summary.round(1))`;

/**
 * The selected script: its code, and how it runs. Beside the run button
 * is the machine, the paper's default unless switched for this run. No
 * estimate: that would mean reading the script and every table it reads.
 * Past runs live in History, so they outlast the script.
 */
function ScriptView({
  code,
  machine,
  menuOpen,
  run,
}: {
  code: ReactNode;
  machine: string;
  menuOpen: boolean;
  run: RunState;
}) {
  return (
    <section className="flex w-full max-w-[calc(var(--u)*760)] min-w-0 flex-col">
      <header className="flex items-center gap-2 pb-3">
        <p className="min-w-0 flex-1 fs-18 font-medium text-fg">
          bootstrap_ci.py
        </p>
        <span data-focus="machine" className="relative">
          <Button icon="cpu">{machine}</Button>
          {menuOpen && <MachineMenu current={machine} />}
        </span>
        <span
          data-focus="run"
          className="flex items-center gap-2 rad-8 bg-fg px-3.5 py-1.5 fs-13 text-page"
        >
          {run === "running" ? (
            <Icon name="loader" className="size-3.5 animate-spin" />
          ) : run === "done" ? (
            <Icon name="check" className="size-3.5" />
          ) : (
            <Icon name="play" className="size-3.5" />
          )}
          {run === "running" ? "Running" : run === "done" ? "Done" : "Run"}
        </span>
      </header>
      <div data-focus="code" className="min-h-0 flex-1 overflow-hidden">
        {code}
      </div>
    </section>
  );
}

/** The machines a run can switch to, under the machine button. */
function MachineMenu({ current }: { current: string }) {
  return (
    <span className="absolute top-full right-0 z-10 mt-2 flex w-[calc(var(--u)*260)] flex-col rad-12 border border-fg/8 bg-surface p-1.5 shadow-[0_16px_40px_-16px_rgb(0_0_0/0.3)]">
      {MACHINES.map((option) => (
        <span
          key={option.name}
          data-machine={option.name}
          className={`flex items-center gap-2 rad-8 px-3 py-2 ${
            option.name === current ? "bg-fg/6" : ""
          }`}
        >
          <span className="min-w-0 flex-1">
            <span className="block fs-13 text-fg">{option.name}</span>
            <span className="block fs-12 text-fg-muted">{option.specs}</span>
          </span>
          {option.name === current && (
            <Icon name="check" className="size-4 text-fg" />
          )}
        </span>
      ))}
    </span>
  );
}

/* Artefacts -------------------------------------------------------------- */

// What the room's scripts have produced.
const ARTEFACTS = [
  "depth_profile.png",
  "ci_by_depth.csv",
  "gain_by_district.png",
  "model_summary.txt",
  "residuals.png",
];

// The plot's data: bootstrap_ci.py's gain in carbon stock under cover crop,
// with its 95% interval, for each depth. Illustrative, and in step with
// Comb's reply in the discussion: the top layer holds, the deepest
// crosses zero.
const GAINS = [
  { depth: "0-10 cm", gain: 8.4, low: 6.1, high: 10.7 },
  { depth: "10-20 cm", gain: 3.2, low: 0.6, high: 5.8 },
  { depth: "20-30 cm", gain: 1.1, low: -1.4, high: 3.6 },
];

/**
 * The selected artefact, shown as itself: here a plot, at a readable
 * size.
 */
function ArtefactView() {
  return (
    <section className="flex w-full max-w-[calc(var(--u)*760)] min-w-0 flex-col">
      <header className="flex items-center gap-2 pb-3">
        <p className="min-w-0 flex-1 fs-18 font-medium text-fg">
          depth_profile.png
        </p>
        <Button icon="download">Download</Button>
      </header>
      {/* The artefact is an image, so it sits apart from the toolbar. */}
      <figure
        data-focus="figure"
        className="mt-6 rad-10 border border-fg/[0.055] bg-fg/[0.015] px-8 pt-8 pb-7"
      >
        <DepthPlot />
      </figure>
    </section>
  );
}

// Plot geometry, in the SVG's own units.
const PLOT = {
  width: 680,
  height: 440,
  left: 92,
  right: 24,
  top: 76,
  bottom: 64,
};
const X_MIN = -4;
const X_MAX = 12;
const TICKS = [-4, 0, 4, 8, 12];

function x(value: number) {
  const span = PLOT.width - PLOT.left - PLOT.right;
  return PLOT.left + ((value - X_MIN) / (X_MAX - X_MIN)) * span;
}

/**
 * A dot-and-interval plot, one row per depth: the gain as a dot, its 95%
 * interval as a line with end caps, the number beside it. A dashed line
 * marks no effect. One series, so no legend; text stays in text colours.
 */
function DepthPlot() {
  const rows = GAINS.length;
  const band = (PLOT.height - PLOT.top - PLOT.bottom) / rows;
  const y = (i: number) => PLOT.top + band * (i + 0.5);
  return (
    <svg
      viewBox={`0 0 ${PLOT.width} ${PLOT.height}`}
      className="block w-full fill-none"
      role="img"
      aria-label="Gain in soil carbon stock under cover crop by depth, with 95% intervals"
    >
      <text x={0} y={18} className="fill-fg text-[15px] font-medium">
        Carbon gain under cover crop, by depth
      </text>
      <text x={0} y={38} className="fill-fg-muted text-[12px]">
        Mean difference from control, with 95% bootstrap interval
      </text>

      {/* Gridlines, recessive, and a dashed line at no effect. */}
      {TICKS.map((tick) => (
        <g key={tick}>
          <line
            x1={x(tick)}
            x2={x(tick)}
            y1={PLOT.top}
            y2={PLOT.height - PLOT.bottom}
            className={tick === 0 ? "stroke-fg/35" : "stroke-fg/[0.07]"}
            strokeDasharray={tick === 0 ? "4 4" : undefined}
          />
          <text
            x={x(tick)}
            y={PLOT.height - PLOT.bottom + 20}
            textAnchor="middle"
            className="fill-fg-muted text-[12px] tabular-nums"
          >
            {tick}
          </text>
        </g>
      ))}
      <text
        x={(x(X_MIN) + x(X_MAX)) / 2}
        y={PLOT.height - 6}
        textAnchor="middle"
        className="fill-fg-muted text-[12px]"
      >
        Gain in carbon stock (t C/ha)
      </text>

      {GAINS.map((row, i) => (
        <g key={row.depth}>
          <text
            x={PLOT.left - 16}
            y={y(i) + 4}
            textAnchor="end"
            className="fill-fg text-[13px]"
          >
            {row.depth}
          </text>
          <line
            x1={x(row.low)}
            x2={x(row.high)}
            y1={y(i)}
            y2={y(i)}
            strokeWidth={2}
            strokeLinecap="round"
            className="stroke-fg/70"
          />
          {[row.low, row.high].map((end) => (
            <line
              key={end}
              x1={x(end)}
              x2={x(end)}
              y1={y(i) - 6}
              y2={y(i) + 6}
              strokeWidth={2}
              strokeLinecap="round"
              className="stroke-fg/70"
            />
          ))}
          <circle
            cx={x(row.gain)}
            cy={y(i)}
            r={6}
            strokeWidth={2}
            className="fill-fg stroke-surface"
          />
          <text
            x={x(row.high) + 12}
            y={y(i) + 4}
            className="fill-fg-muted text-[12px] tabular-nums"
          >
            {row.gain.toFixed(1)}
          </text>
        </g>
      ))}
    </svg>
  );
}
