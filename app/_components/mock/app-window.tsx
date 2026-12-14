import type { ReactNode } from "react";
import { CloudCheckIcon } from "../icons/animated/cloud-check";
import { PanelRightDockIcon } from "../icons/animated/panel-right-dock";
import { IconRail } from "./icon-rail";
import { MotionPreference } from "./motion-preference";
import {
  AvatarStack,
  Caret,
  cursorTones,
  Dot,
  Glyph,
  MockCanvas,
  people,
} from "./primitives";

/*
 * The hero illustration: papermache at desktop size (1440 x 900), inside
 * a thin frosted glass frame that also holds the icon rail. One paper open
 * in the editor with two co-authors in it, and the viewer's private
 * scratchpad beside it. Inside the window, groups are set apart by space and
 * tone, not lines; only the chart in the article has a border.
 */

const TITLE = "Cover crops and soil carbon in smallholder maize systems";

export function AppWindow() {
  return (
    <MockCanvas width={1440} height={900}>
      <MotionPreference>
        {/* The frame: translucent and blurred, so the glow behind it shows
          through as frosted glass. Thin on three sides; the icon rail sets
          its width on the left. */}
        <div className="absolute inset-0 flex rad-20 border border-[rgb(255_255_255/0.7)] bg-[rgb(255_255_255/0.35)] py-1.5 pr-1.5 shadow-[inset_0_1px_0_rgb(255_255_255/0.6),0_30px_80px_-30px_rgb(0_0_0/0.25)] backdrop-blur-2xl backdrop-saturate-150 dark:border-[rgb(255_255_255/0.12)] dark:bg-[rgb(255_255_255/0.05)] dark:shadow-[inset_0_1px_0_rgb(255_255_255/0.08),0_30px_80px_-30px_rgb(0_0_0/0.9)]">
          <IconRail />
          <div className="flex min-w-0 flex-1 overflow-hidden rad-14 bg-surface">
            <div className="flex min-w-0 flex-1 flex-col">
              <TitleBar />
              <Tabs />
              <Editor />
            </div>
            {/* Runs the full height of the window, beside everything else. */}
            <Scratchpad />
          </div>
        </div>
      </MotionPreference>
    </MockCanvas>
  );
}

function TitleBar() {
  return (
    <div className="flex h-13 flex-none items-center gap-6 px-5 pt-1">
      <div className="flex min-w-0 flex-1 items-center gap-2.5 text-fg-muted">
        {/* Opens the full sidebar: the scratchpad's collapse icon, mirrored. */}
        <PanelRightDockIcon className="size-4.5 -scale-x-100 text-fg-muted [&>svg]:size-full" />
        <span>Papers</span>
        <span className="text-fg-subtle">/</span>
        <span className="truncate text-fg">{TITLE}</span>
        {/* Saved to the cloud: an icon, no label. */}
        <CloudCheckIcon className="size-4.5 text-fg-subtle [&>svg]:size-full" />
      </div>
    </div>
  );
}

// The writing first, then what it rests on (data, code, sources), then
// its record, then the rules that govern it.
const TABS: { label: string; indicator?: ReactNode }[] = [
  { label: "Paper" },
  { label: "Database", indicator: <Doughnut used={0.32} /> },
  { label: "Scripts", indicator: <Count n={7} /> },
  { label: "References", indicator: <Count n={42} /> },
  { label: "History" },
  { label: "Settings" },
];

/**
 * The paper's sections, as small secondary buttons: a 5% fill of the text
 * colour and a faint border. The selected tab (Paper) doubles the fill and
 * strengthens its text.
 */
function Tabs() {
  return (
    <div className="flex flex-none items-center gap-1.5 px-5 pt-1 pb-3">
      {TABS.map(({ label, indicator }) => {
        const selected = label === "Paper";
        return (
          <span
            key={label}
            className={`flex h-7 items-center gap-2 rad-7 border px-3 fs-13 leading-none ${
              selected
                ? "border-fg/10 bg-fg/10 font-medium text-fg"
                : "border-fg/5 bg-fg/4 text-fg-muted"
            }`}
          >
            {label}
            {indicator}
          </span>
        );
      })}
    </div>
  );
}

/** How much of the paper's data allowance is used, as a small ring. */
function Doughnut({ used }: { used: number }) {
  const r = 5;
  const circumference = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 14 14" className="size-3.5 -rotate-90">
      <circle
        cx="7"
        cy="7"
        r={r}
        fill="none"
        strokeWidth="2.5"
        className="stroke-fg/15"
      />
      <circle
        cx="7"
        cy="7"
        r={r}
        fill="none"
        strokeWidth="2.5"
        strokeDasharray={`${circumference * used} ${circumference}`}
        className="stroke-tissue-teal"
      />
    </svg>
  );
}

/** A count beside a tab label, such as the number of references. */
function Count({ n }: { n: number }) {
  return (
    <span className="fs-11 font-medium text-fg-subtle tabular-nums">{n}</span>
  );
}

function Editor() {
  const blue = cursorTones.blue;
  return (
    <main className="relative min-w-0 overflow-hidden">
      <article className="mx-auto w-[calc(var(--u)*640)] pt-10">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-fg/8 px-2.5 py-1 fs-12 leading-none text-fg-muted">
            <Dot className="bg-fg-subtle" />
            Private draft
          </span>
          <span className="fs-12 font-medium tracking-[0.06em] text-fg-subtle uppercase">
            Draft 4
          </span>
        </div>
        <h1 className="mt-3 fs-32 leading-[1.12] font-medium tracking-[-0.025em] text-fg">
          {TITLE}
        </h1>
        <div className="mt-5 flex items-center gap-3 text-fg-muted">
          <AvatarStack
            list={[people.amara, people.kwame, people.leo, people.wen]}
            size={20}
          />
          <span>Okafor, Mensah, Brandt, Li</span>
        </div>

        <h2 className="mt-12 fs-18 font-medium tracking-[-0.01em] text-fg">
          2.3 Soil sampling
        </h2>
        <p className="mt-3 fs-15 leading-[1.9] text-fg/85">
          We took paired cores from 48 plots across three districts at the end
          of the 2025 long rains. Each core was split into 0 to 10, 10 to 20,
          and 20 to 30 cm depths, air-dried, and sieved to 2 mm.{" "}
          <span className={`rad-2 ${blue.selection}`}>
            Bulk density was measured on a separate intact core
          </span>
          <Caret person={people.amara} /> from each plot.
        </p>
        <p className="mt-4 fs-15 leading-[1.9] text-fg/85">
          Raw measurements are in{" "}
          <span className="inline-flex translate-y-[calc(var(--u)*-1)] items-center gap-1 rad-6 bg-subtle px-1.5 py-0.5 font-mono fs-12 text-fg">
            <Glyph name="file" className="size-3" />
            soil_cores_2026.csv
          </span>{" "}
          in this paper&apos;s database. We report organic carbon stocks on an
          equivalent soil mass basis
          <Caret person={people.kwame} /> to avoid bias from tillage.
        </p>

        <figure className="mt-9 rad-12 border border-line p-6">
          <Chart />
          <figcaption className="mt-4 fs-12 text-fg-muted">
            Figure 2. Soil organic carbon, 0 to 30 cm, by treatment and year.
          </figcaption>
        </figure>

        <p className="mt-8 fs-15 leading-[1.9] text-fg/85">
          Plots under a cover crop held more carbon in every district, with the
          largest gain in the top 10 cm.
        </p>
      </article>
    </main>
  );
}

/** Paired bars: before and after, five treatments. */
function Chart() {
  const bars = [
    [42, 47],
    [40, 58],
    [44, 63],
    [39, 52],
    [43, 71],
  ];
  return (
    <div className="flex h-36 items-end gap-8 border-b border-line px-2">
      {bars.map(([before, after], index) => (
        <div
          key={index}
          className="flex h-full flex-1 items-end justify-center gap-1"
        >
          <span
            className="w-4 rad-2 bg-line-strong"
            style={{ height: `${before}%` }}
          />
          <span className="w-4 rad-2 bg-fg" style={{ height: `${after}%` }} />
        </div>
      ))}
    </div>
  );
}

/** The person's private notes for this paper, beside the draft. */
function Scratchpad() {
  const todos = [
    { text: "Check bulk density outliers in plots 31 to 34", done: true },
    { text: "Send Leo the updated plot_metadata.xlsx", done: true },
    { text: "Ask Kwame if the 2024 cores used the same sieve", done: false },
    { text: "Rerun the bootstrap with 20,000 resamples", done: false },
    { text: "Cut the abstract to 200 words", done: false },
  ];
  return (
    // Part of the editor, full height and flush to its edges; only the
    // slightly different background sets it apart.
    <aside className="flex w-[calc(var(--u)*400)] flex-none flex-col bg-fg/4 px-6 pb-6">
      {/* Same height as the title strip, so the header sits level with
          the breadcrumb. */}
      <header className="-mr-4 flex h-13 flex-none items-center gap-3 pt-1">
        <p className="fs-15 font-medium text-fg">Scratchpad</p>
        <span className="fs-12 text-fg-subtle">Only you</span>
        {/* Collapses the scratchpad into the side of the window. */}
        <span className="ml-auto flex size-9 items-center justify-center rad-8 text-fg-muted">
          <PanelRightDockIcon className="size-4.5 [&>svg]:size-full" />
        </span>
      </header>

      <div className="mt-10 flex flex-col gap-8 leading-[1.6] text-fg/80">
        <NoteGroup label="Before Friday">
          <ul className="flex flex-col gap-2.5">
            {todos.map((todo) => (
              <li key={todo.text} className="flex gap-2.5 leading-[1.45]">
                <span
                  className={`mt-0.5 flex size-4 flex-none items-center justify-center rad-4 ${
                    todo.done ? "bg-fg text-page" : "bg-fg/8"
                  }`}
                >
                  {todo.done && <Glyph name="check" className="size-3" />}
                </span>
                <span
                  className={todo.done ? "text-fg-subtle line-through" : ""}
                >
                  {todo.text}
                </span>
              </li>
            ))}
          </ul>
        </NoteGroup>

        <NoteGroup label="Reviewer 2">
          <p>
            Will ask why we used equivalent soil mass, not fixed depth. Cite
            Wendt and Hauser (2013) and keep the answer to two sentences.
          </p>
        </NoteGroup>

        <NoteGroup label="Open questions">
          <ul className="flex list-disc flex-col gap-1.5 pl-4 marker:text-fg-subtle">
            <li>Are three seasons enough to claim a trend below 20 cm?</li>
            <li>
              Report district B on its own? Its interval crosses zero at 20 to
              30 cm.
            </li>
          </ul>
        </NoteGroup>

        <NoteGroup label="Ideas">
          <ul className="flex list-disc flex-col gap-1.5 pl-4 marker:text-fg-subtle">
            <li>Figure 2 might read better as a slope chart.</li>
            <li>A map of the 48 plots for the supplement.</li>
          </ul>
          <p className="mt-3 inline-block rad-6 bg-fg/6 px-2 py-1 font-mono fs-12 text-fg">
            stock = BD × SOC × depth × 10
          </p>
        </NoteGroup>
      </div>
    </aside>
  );
}

/** A small labelled group of notes inside the scratchpad. */
function NoteGroup({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <section>
      <p className="mb-3 fs-11 font-medium tracking-[0.06em] text-fg-subtle uppercase">
        {label}
      </p>
      {children}
    </section>
  );
}
