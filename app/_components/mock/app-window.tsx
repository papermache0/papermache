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
 * The hero illustration: papermache at desktop size (1440 x 900). One
 * paper open in the editor, two co-authors in it, its history and data
 * room beside it.
 */

const TITLE = "Cover crops and soil carbon in smallholder maize systems";

export function AppWindow() {
  return (
    <MockCanvas width={1440} height={900}>
      <div className="absolute inset-0 flex flex-col overflow-hidden rad-14 border border-line bg-surface shadow-window">
        <TitleBar />
        <div className="grid min-h-0 flex-1 grid-cols-[calc(var(--u)*248)_1fr_calc(var(--u)*340)]">
          <Sidebar />
          <Editor />
          <Inspector />
        </div>
      </div>
    </MockCanvas>
  );
}

function TitleBar() {
  return (
    <div className="flex h-13 flex-none items-center gap-6 border-b border-line px-5">
      <WindowControls />
      <div className="flex min-w-0 flex-1 items-center gap-2 text-fg-muted">
        <span>Soil Ecology Lab</span>
        <span className="text-fg-subtle">/</span>
        <span>Papers</span>
        <span className="text-fg-subtle">/</span>
        <span className="truncate text-fg">{TITLE}</span>
      </div>
      <Pill>
        <Dot className="bg-fg-subtle" />
        Draft, private
      </Pill>
      <AvatarStack list={[people.amara, people.kwame, people.leo, people.wen]} size={24} />
    </div>
  );
}

function Sidebar() {
  const nav = [
    { label: "Papers", glyph: "doc", active: true },
    { label: "Data rooms", glyph: "database" },
    { label: "Compute", glyph: "chip" },
    { label: "Published", glyph: "globe" },
  ] as const;
  const papers = [
    { title: TITLE, active: true },
    { title: "Root exudates under drought stress" },
    { title: "A field guide to soil coring" },
    { title: "Nitrogen budgets, 2019 to 2025" },
  ];
  return (
    <aside className="flex flex-col gap-7 border-r border-line bg-sunken px-3 py-4">
      <div className="flex items-center gap-2.5 px-2">
        <span className="flex size-6 items-center justify-center rad-6 bg-fg fs-11 font-semibold text-page">
          S
        </span>
        <span className="font-medium">Soil Ecology Lab</span>
      </div>
      <div className="flex items-center gap-2 rad-8 border border-line bg-surface px-2.5 py-1.5 text-fg-subtle">
        <Glyph name="search" className="size-3.5" />
        Search
      </div>
      <nav className="flex flex-col gap-0.5">
        {nav.map((item) => (
          <span
            key={item.label}
            className={`flex items-center gap-2.5 rad-8 px-2.5 py-1.5 ${"active" in item ? "bg-subtle text-fg" : "text-fg-muted"}`}
          >
            <Glyph name={item.glyph} className="size-4" />
            {item.label}
          </span>
        ))}
      </nav>
      <div className="flex flex-col gap-0.5">
        <span className="px-2.5 pb-2 fs-11 font-medium tracking-[0.06em] text-fg-subtle uppercase">
          Recent
        </span>
        {papers.map((paper) => (
          <span
            key={paper.title}
            className={`truncate rad-8 px-2.5 py-1.5 ${paper.active ? "text-fg" : "text-fg-muted"}`}
          >
            {paper.title}
          </span>
        ))}
      </div>
    </aside>
  );
}

function Editor() {
  const blue = cursorTones.blue;
  return (
    <main className="relative min-w-0 overflow-hidden">
      <div className="flex items-center gap-5 border-b border-line px-10 py-3 text-fg-muted">
        <span className="text-fg">Paper</span>
        <span>Outline</span>
        <span>References</span>
        <span className="ml-auto flex items-center gap-1.5 fs-12 text-fg-subtle">
          <Glyph name="check" className="size-3.5" />
          Saved
        </span>
      </div>
      <article className="mx-auto w-[calc(var(--u)*640)] pt-14">
        <p className="fs-12 font-medium tracking-[0.06em] text-fg-subtle uppercase">Draft 4</p>
        <h1 className="mt-3 fs-32 leading-[1.12] font-medium tracking-[-0.025em] text-fg">{TITLE}</h1>
        <div className="mt-5 flex items-center gap-3 text-fg-muted">
          <AvatarStack list={[people.amara, people.kwame, people.leo, people.wen]} size={20} />
          <span>Okafor, Mensah, Brandt, Li</span>
        </div>

        <h2 className="mt-12 fs-18 font-medium tracking-[-0.01em] text-fg">2.3 Soil sampling</h2>
        <p className="mt-3 fs-15 leading-[1.9] text-fg/85">
          We took paired cores from 48 plots across three districts at the end of the
          2025 long rains. Each core was split into 0 to 10, 10 to 20, and 20 to 30 cm
          depths, air-dried, and sieved to 2 mm.{" "}
          <span className={`rad-2 ${blue.selection}`}>
            Bulk density was measured on a separate intact core
          </span>
          <Caret person={people.amara} /> from each plot.
        </p>
        <p className="mt-4 fs-15 leading-[1.9] text-fg/85">
          Raw measurements are in{" "}
          <span className="inline-flex translate-y-[calc(var(--u)*-1)] items-center gap-1 rad-6 border border-line bg-sunken px-1.5 py-0.5 font-mono fs-12 text-fg">
            <Glyph name="file" className="size-3" />
            soil_cores_2026.csv
          </span>{" "}
          in this paper&apos;s data room. We report organic carbon stocks on an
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
        <div key={index} className="flex h-full flex-1 items-end justify-center gap-1">
          <span className="w-4 rad-2 bg-line-strong" style={{ height: `${before}%` }} />
          <span className="w-4 rad-2 bg-fg" style={{ height: `${after}%` }} />
        </div>
      ))}
    </div>
  );
}

function Inspector() {
  const history = [
    { person: people.amara, action: "edited", target: "2.3 Soil sampling", time: "now" },
    { person: people.kwame, action: "edited", target: "2.3 Soil sampling", time: "1 min" },
    { person: people.wen, action: "ran", target: "bootstrap_ci.py", time: "14 min", mono: true },
    { person: people.leo, action: "added", target: "soil_cores_2026.csv", time: "2 h", mono: true },
    { person: people.amara, action: "wrote", target: "3.1 Results", time: "Yesterday" },
  ];
  const files = [
    { name: "soil_cores_2026.csv", size: "1.4 GB" },
    { name: "plot_metadata.xlsx", size: "220 KB" },
    { name: "bootstrap_ci.py", size: "6 KB" },
  ];
  return (
    <aside className="flex flex-col border-l border-line">
      <div className="flex items-center gap-5 border-b border-line px-6 py-3 text-fg-muted">
        <span className="text-fg">History</span>
        <span>Data</span>
      </div>

      <ol className="flex flex-col gap-5 px-6 pt-6">
        {history.map((entry, index) => (
          <li key={index} className="flex gap-3">
            <Avatar person={entry.person} size={22} />
            <div className="min-w-0 flex-1">
              <p className="leading-[1.4] text-fg-muted">
                <span className="text-fg">{entry.person.name}</span> {entry.action}{" "}
                <span className={entry.mono ? "font-mono fs-12 text-fg" : "text-fg"}>
                  {entry.target}
                </span>
              </p>
              <p className="mt-0.5 fs-12 text-fg-subtle">{entry.time}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mx-6 mt-auto mb-6 rad-12 border border-line p-4">
        <div className="flex items-baseline justify-between">
          <span className="font-medium text-fg">Data room</span>
          <span className="fs-12 text-fg-muted">3.2 of 10 GB</span>
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-subtle">
          <div className="h-full w-[32%] rounded-full bg-fg" />
        </div>
        <ul className="mt-4 flex flex-col gap-2.5">
          {files.map((file) => (
            <li key={file.name} className="flex items-center gap-2 text-fg-muted">
              <Glyph name="file" className="size-3.5" />
              <span className="flex-1 truncate font-mono fs-12 text-fg">{file.name}</span>
              <span className="fs-12">{file.size}</span>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
