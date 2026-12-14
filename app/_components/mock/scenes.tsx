import type { ReactNode } from "react";
import {
  Avatar,
  AvatarStack,
  Caret,
  cursorTones,
  Dot,
  Glyph,
  MockCanvas,
  people,
  Pill,
  WindowControls,
} from "./primitives";

/*
 * Close-ups of papermache for the feature grid and the credit section.
 * Each is a 960 x 600 stage (16:10) with one window on it. The window runs
 * off the bottom-right edge, so it reads as part of a larger screen.
 */

function Stage({ children }: { children: ReactNode }) {
  return (
    // "stage-canvas": a parent can give the stage a taller shape.
    <MockCanvas width={960} height={600} className="stage-canvas">
      {/* "stage": a parent can clear this backdrop, as the feature cards do. */}
      <div className="stage absolute inset-0 overflow-hidden rad-16 bg-subtle">
        {/* "stage-window": a parent can make the window fill the stage. */}
        <div className="stage-window absolute top-14 left-14 h-[calc(var(--u)*640)] w-[calc(var(--u)*904)] overflow-hidden rad-12 border border-line bg-surface shadow-window">
          {children}
        </div>
      </div>
    </MockCanvas>
  );
}

function Bar({ children }: { children?: ReactNode }) {
  return (
    <div className="flex h-12 items-center gap-5 border-b border-line px-5 fs-14 text-fg-muted">
      <WindowControls />
      {children}
    </div>
  );
}

/* Write together ------------------------------------------------------- */

export function WriteScene() {
  const blue = cursorTones.blue;
  const teal = cursorTones.teal;
  return (
    <Stage>
      <Bar>
        <span className="text-fg">Cover crops and soil carbon</span>
        <Pill className="ml-auto fs-13">
          <Dot className="bg-fg-subtle" />
          Draft, private
        </Pill>
        <AvatarStack
          list={[people.mildred, people.meshach, people.leo]}
          size={26}
        />
      </Bar>
      <div className="px-16 pt-14">
        <p className="fs-14 font-medium tracking-[0.06em] text-fg-subtle uppercase">
          4 Discussion
        </p>
        <p className="mt-5 max-w-[calc(var(--u)*720)] fs-24 leading-[1.8] tracking-[-0.01em] text-fg/85">
          Cover crops raised soil carbon in every district we sampled.{" "}
          <span className={`rad-2 ${blue.selection}`}>
            The effect was largest in the top 10 cm
          </span>
          <Caret person={people.mildred} />, where residue enters the soil first,
          and smaller below 20 cm.{" "}
          <span className={`rad-2 ${teal.selection}`}>
            Three seasons may be too short
          </span>
          <Caret person={people.meshach} /> to see change at depth.
        </p>
        <p className="mt-6 max-w-[calc(var(--u)*720)] fs-24 leading-[1.8] tracking-[-0.01em] text-fg/85">
          Smallholders weigh carbon against the cost of seed and labour, so
          adoption depends on yield as much as on soil.
        </p>
      </div>
    </Stage>
  );
}

/* Keep data beside the paper -------------------------------------------- */

export function DataScene() {
  const rows = [
    {
      name: "soil_cores_2026.csv",
      glyph: "file",
      size: "1.4 GB",
      by: people.meshach,
      when: "2 h ago",
    },
    {
      name: "field_photos",
      glyph: "folder",
      size: "1.1 GB",
      by: people.leo,
      when: "Yesterday",
    },
    {
      name: "drone_ndvi_2025.tif",
      glyph: "file",
      size: "640 MB",
      by: people.wen,
      when: "3 days ago",
    },
    {
      name: "plot_metadata.xlsx",
      glyph: "file",
      size: "220 KB",
      by: people.mildred,
      when: "Last week",
    },
    {
      name: "bootstrap_ci.py",
      glyph: "file",
      size: "6 KB",
      by: people.wen,
      when: "Last week",
    },
  ] as const;
  return (
    <Stage>
      <Bar>
        <span className="text-fg">This paper</span>
        <span>Soil Ecology Lab</span>
      </Bar>
      <div className="px-8 pt-8">
        <div className="flex items-end justify-between gap-8">
          <div>
            <p className="fs-22 font-medium tracking-[-0.015em] text-fg">
              Data room
            </p>
            <p className="mt-1 fs-14 text-fg-muted">
              Cover crops and soil carbon
            </p>
          </div>
          <div className="w-[calc(var(--u)*260)]">
            <div className="flex justify-between fs-13 text-fg-muted">
              <span>3.2 GB used</span>
              <span>10 GB</span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-subtle">
              <div className="h-full w-[32%] rounded-full bg-fg" />
            </div>
          </div>
        </div>
        <div className="mt-8 grid grid-cols-[1fr_calc(var(--u)*110)_calc(var(--u)*170)_calc(var(--u)*140)] border-b border-line pb-3 fs-13 text-fg-subtle">
          <span>Name</span>
          <span>Size</span>
          <span>Added by</span>
          <span>Updated</span>
        </div>
        {rows.map((row) => (
          <div
            key={row.name}
            className="grid grid-cols-[1fr_calc(var(--u)*110)_calc(var(--u)*170)_calc(var(--u)*140)] items-center border-b border-line py-3.5 fs-15 text-fg-muted"
          >
            <span className="flex items-center gap-2.5 text-fg">
              <Glyph name={row.glyph} className="size-4.5 text-fg-muted" />
              <span className="font-mono fs-14">{row.name}</span>
            </span>
            <span>{row.size}</span>
            <span className="flex items-center gap-2">
              <Avatar person={row.by} size={20} />
              {row.by.name.split(" ")[0]}
            </span>
            <span>{row.when}</span>
          </div>
        ))}
      </div>
    </Stage>
  );
}

/* Run analysis on compute credit ----------------------------------------- */

export function ComputeScene() {
  const machines = [
    { name: "CPU, 4 cores", memory: "16 GB memory" },
    { name: "CPU, 16 cores", memory: "64 GB memory", selected: true },
    { name: "GPU, 1 card", memory: "24 GB memory" },
  ];
  const log = [
    ["06:36", "Loading soil_cores_2026.csv (412,880 rows)"],
    ["06:38", "Resampling 10,000 times across 48 plots"],
    ["06:41", "Treatment effect 0 to 10 cm: 8.4 t C/ha"],
    ["06:42", "Writing results/ci_by_depth.csv"],
  ];
  return (
    <Stage>
      <Bar>
        <span className="flex items-center gap-2 text-fg">
          <Glyph name="file" className="size-4" />
          <span className="font-mono fs-14">bootstrap_ci.py</span>
        </span>
        <span className="ml-auto flex items-center gap-2 text-fg">
          <span className="size-2 rounded-full bg-tissue-teal" />
          Running, 6 min 42 s
        </span>
      </Bar>
      <div className="grid grid-cols-[calc(var(--u)*330)_1fr]">
        <div className="flex flex-col gap-3 border-r border-line p-7">
          <p className="pb-1 fs-13 font-medium tracking-[0.06em] text-fg-subtle uppercase">
            Hardware
          </p>
          {machines.map((machine) => (
            <div
              key={machine.name}
              className={`flex items-center gap-3 rad-10 border px-4 py-3.5 ${
                machine.selected ? "border-fg" : "border-line"
              }`}
            >
              <span
                className={`flex size-4 items-center justify-center rounded-full border ${
                  machine.selected ? "border-fg" : "border-line-strong"
                }`}
              >
                {machine.selected && (
                  <span className="size-2 rounded-full bg-fg" />
                )}
              </span>
              <span className="flex flex-col">
                <span className="fs-15 text-fg">{machine.name}</span>
                <span className="fs-13 text-fg-muted">{machine.memory}</span>
              </span>
            </div>
          ))}
          <div className="mt-4 border-t border-line pt-5">
            <div className="flex justify-between fs-13 text-fg-muted">
              <span>Compute credit this month</span>
              <span>62% left</span>
            </div>
            <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-subtle">
              <div className="h-full w-[62%] rounded-full bg-fg" />
            </div>
          </div>
        </div>
        <div className="bg-sunken p-7 font-mono fs-13 leading-[2]">
          {log.map(([time, line]) => (
            <p key={time} className="flex gap-5">
              <span className="text-fg-subtle">{time}</span>
              <span className="text-fg/85">{line}</span>
            </p>
          ))}
          <p className="flex gap-5">
            <span className="text-fg-subtle">06:42</span>
            <span className="inline-block h-[1.1em] w-[0.6em] translate-y-[0.35em] bg-fg" />
          </p>
        </div>
      </div>
    </Stage>
  );
}

/* Publish and keep the history ------------------------------------------- */

export function PublishScene() {
  const versions = [
    {
      label: "Version 3",
      note: "Published",
      date: "14 Nov 2026",
      current: true,
    },
    { label: "Version 2", note: "Revised after review", date: "2 Nov 2026" },
    { label: "Version 1", note: "First draft shared", date: "9 Oct 2026" },
  ];
  return (
    <Stage>
      <Bar>
        <span className="text-fg-muted">Paper</span>
        <span className="text-fg">Markdown</span>
        <Pill className="ml-auto fs-13 text-fg">
          <Dot className="bg-tissue-teal" />
          Published
        </Pill>
      </Bar>
      <div className="grid grid-cols-[1fr_calc(var(--u)*300)]">
        <div className="p-8 font-mono fs-14 leading-[1.9] text-fg/85">
          <p className="text-fg">
            # Cover crops and soil carbon in smallholder maize systems
          </p>
          <p className="mt-4 text-fg-muted">
            Ng&apos;ang&apos;a M., Ojo M., Brandt L., Li W.
          </p>
          <p className="mt-4 text-fg">## Abstract</p>
          <p className="mt-2">
            We measured soil organic carbon in 48 paired plots across three
            districts over three seasons. Plots under a cover crop held more
            carbon at every depth, with the largest gain in the top 10 cm.
          </p>
        </div>
        <div className="border-l border-line p-7">
          <p className="pb-4 fs-13 font-medium tracking-[0.06em] text-fg-subtle uppercase">
            History
          </p>
          <ol className="relative flex flex-col gap-6 pl-6">
            <span className="absolute top-1.5 bottom-1.5 left-[calc(var(--u)*4)] w-px bg-line-strong" />
            {versions.map((version) => (
              <li key={version.label} className="relative">
                <span
                  className={`absolute top-1.5 -left-6 size-2.5 rounded-full border ${
                    version.current
                      ? "border-fg bg-fg"
                      : "border-line-strong bg-surface"
                  }`}
                />
                <p className="fs-15 text-fg">{version.label}</p>
                <p className="fs-13 text-fg-muted">{version.note}</p>
                <p className="fs-13 text-fg-subtle">{version.date}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Stage>
  );
}

/* Every contributor, on the record ---------------------------------------- */

type Share = {
  writing: number;
  data: number;
  analysis: number;
  review: number;
};

export function LedgerScene() {
  const rows: {
    person: (typeof people)[keyof typeof people];
    share: Share;
    detail: string;
  }[] = [
    {
      person: people.mildred,
      share: { writing: 58, data: 4, analysis: 6, review: 10 },
      detail: "Wrote Introduction, Results",
    },
    {
      person: people.meshach,
      share: { writing: 14, data: 46, analysis: 8, review: 6 },
      detail: "Collected and cleaned field data",
    },
    {
      person: people.wen,
      share: { writing: 6, data: 8, analysis: 52, review: 4 },
      detail: "Ran 38 analyses",
    },
    {
      person: people.leo,
      share: { writing: 18, data: 22, analysis: 4, review: 12 },
      detail: "Added 11 datasets",
    },
    {
      person: people.nia,
      share: { writing: 8, data: 0, analysis: 2, review: 40 },
      detail: "Reviewed Methods",
    },
  ];
  const kinds = [
    { key: "writing", label: "Writing", className: "bg-tissue-blue" },
    { key: "data", label: "Data", className: "bg-tissue-teal" },
    { key: "analysis", label: "Analysis", className: "bg-fg" },
    { key: "review", label: "Review", className: "bg-glue-gloss" },
  ] as const;
  return (
    <Stage>
      <Bar>
        <span className="text-fg">Contributors</span>
        <span>History</span>
      </Bar>
      <div className="px-8 pt-8">
        <div className="flex items-center gap-6 fs-13 text-fg-muted">
          {kinds.map((kind) => (
            <span key={kind.key} className="flex items-center gap-2">
              <span className={`size-2.5 rad-2 ${kind.className}`} />
              {kind.label}
            </span>
          ))}
        </div>
        <ul className="mt-6 flex flex-col">
          {rows.map((row) => (
            <li
              key={row.person.name}
              className="grid grid-cols-[calc(var(--u)*240)_1fr] items-center gap-6 border-t border-line py-4"
            >
              <span className="flex items-center gap-3">
                <Avatar person={row.person} size={30} />
                <span className="flex flex-col">
                  <span className="fs-15 text-fg">{row.person.name}</span>
                  <span className="fs-13 text-fg-muted">{row.detail}</span>
                </span>
              </span>
              <span className="flex h-2.5 gap-0.5">
                {kinds.map((kind) =>
                  row.share[kind.key] > 0
                    ? (
                      <span
                        key={kind.key}
                        className={`h-full rad-2 ${kind.className}`}
                        style={{ width: `${row.share[kind.key]}%` }}
                      />
                    )
                    : null
                )}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Stage>
  );
}
