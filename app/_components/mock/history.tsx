import type { ReactNode, Ref } from "react";
import { AppWorld, Frame } from "./app-world";
import { CombAvatar } from "./comb-avatar";
import { Button, type Option, Select } from "./controls";
import {
  CONTRIBUTORS,
  contributions,
  type ContributorId,
  type Counts,
  type Domain,
  DOMAINS,
  type Entry,
  LOG,
  type Range,
  RANGES,
  total,
  type When,
} from "./history-data";
import { Avatar } from "./primitives";

/*
 * The paper's History tab. On the left, what was done, newest first, as
 * running text. On the right, how much each contributor has done in each
 * domain over a range of time; hovering a bar says what's in it. Only the
 * bars and the avatars carry colour, so the page stays quiet.
 */

type Menu = "range" | "filter";

export type HistoryState = {
  range: Range;
  who: ContributorId | "all";
  when: When;
  domain: Domain | "all";
  /** The menu that's open, if any. */
  menu?: Menu;
  /** Whose bar is under the pointer, if any. */
  hover?: ContributorId;
};

const NO_FILTER = { who: "all", when: "any", domain: "all" } as const;

export const HISTORY: HistoryState = {
  range: "12w",
  ...NO_FILTER,
};

type Change = (patch: Partial<HistoryState>) => void;
type ViewProps = { state: HistoryState; onChange?: Change };

// The logo mark's four colours, from the one that stands out most against
// the page to the one that stands out least. A dark page turns the order
// round, so the run starts on cream and ends on the deep blue.
const FILLS: Record<Domain, string> = {
  Paper: "bg-ink-navy dark:bg-glue-gloss",
  Data: "bg-tissue-blue dark:bg-tissue-teal",
  Admin: "bg-tissue-teal dark:bg-tissue-blue",
  Other: "bg-glue-gloss dark:bg-(--blue-deep)",
};

/** The paper's History tab, in a frame of its own. */
export function History({ state = HISTORY, onChange }: Partial<ViewProps>) {
  return (
    <Frame>
      <HistoryWorld state={state} onChange={onChange} />
    </Frame>
  );
}

export function HistoryWorld({
  state,
  onChange,
  worldRef,
  overlay,
}: ViewProps & { worldRef?: Ref<HTMLDivElement>; overlay?: ReactNode }) {
  return (
    <AppWorld tab="History" worldRef={worldRef} overlay={overlay}>
      <div className="flex min-h-0 flex-1 justify-center gap-36 pt-6">
        <Activity state={state} onChange={onChange} />
        <Contributors state={state} onChange={onChange} />
      </div>
    </AppWorld>
  );
}

/** Opens a menu, or closes it if it's open. */
function toggle(state: HistoryState, menu: Menu, onChange?: Change) {
  return () => onChange?.({ menu: state.menu === menu ? undefined : menu });
}

/**
 * A contributor's name led by their avatar, which is part of it: small enough
 * for a line of text, and never parted from the name by a line break.
 */
function Name({ id, titles = false }: { id: ContributorId; titles?: boolean }) {
  const contributor = CONTRIBUTORS.find((c) => c.id === id);
  const person = contributor?.person;
  const name = (titles ? contributor?.name : person?.name) ?? "Comb";
  const [first, ...rest] = name.split(" ");
  return (
    <span className="font-medium text-fg">
      <span className="whitespace-nowrap">
        <span className="relative -top-px mr-1.5 inline-flex align-middle">
          {person ? (
            <Avatar person={person} size={18} />
          ) : (
            <CombAvatar size={18} />
          )}
        </span>
        {first}
      </span>
      {rest.length > 0 && ` ${rest.join(" ")}`}
    </span>
  );
}

/* Contributors ----------------------------------------------------------- */

function Contributors({ state, onChange }: ViewProps) {
  const { range, hover } = state;
  const rows = CONTRIBUTORS.map(({ id }) => ({
    id,
    counts: contributions(id, range),
  }));
  // One scale for everyone, so the rows compare.
  const peak = Math.max(1, ...rows.map(({ counts }) => total(counts)));

  return (
    <section
      data-focus="contributors"
      className="flex w-[calc(var(--u)*320)] flex-none flex-col"
    >
      <header className="flex items-center justify-between">
        <p className="fs-18 font-medium text-fg">Contributors</p>
        <Select
          icon="calendar"
          options={RANGES}
          value={range}
          open={state.menu === "range"}
          onToggle={toggle(state, "range", onChange)}
          onSelect={(next) => onChange?.({ range: next, menu: undefined })}
        />
      </header>
      <ul className="flex flex-col gap-6 pt-7">
        {rows.map(({ id, counts }) => (
          <li key={id} className="fs-14 leading-[1.7]">
            <Name id={id} titles />
            <div
              data-bars={id}
              onMouseEnter={() => onChange?.({ hover: id })}
              onMouseLeave={() => onChange?.({ hover: undefined })}
              className="relative pt-2"
            >
              <Bar counts={counts} peak={peak} />
              {hover === id && <Distribution counts={counts} />}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

/**
 * A contributor's work as a row of blocks, one for each domain, with a
 * hairline gap between them. Corners are rounded but never full: the smallest block is
 * wide enough to keep a straight edge on every side.
 */
function Bar({ counts, peak }: { counts: Counts; peak: number }) {
  return (
    <span
      className="flex h-1.5 min-w-max gap-[calc(var(--u)*1.5)]"
      style={{ width: `${(total(counts) / peak) * 100}%` }}
    >
      {counts.map(
        (n, i) =>
          n > 0 && (
            <span
              key={DOMAINS[i]}
              className={`min-w-[calc(var(--u)*7)] rad-2 ${FILLS[DOMAINS[i]]}`}
              style={{ flexGrow: n, flexBasis: 0 }}
            />
          ),
      )}
    </span>
  );
}

/** How many contributions are in each block of the bar under the pointer. */
function Distribution({ counts }: { counts: Counts }) {
  return (
    <span className="pointer-events-none absolute top-full left-0 z-10 mt-2 flex w-[calc(var(--u)*210)] flex-col gap-2 rad-12 border border-fg/8 bg-surface p-3.5 fs-13 leading-[1.45] shadow-[0_16px_40px_-16px_rgb(0_0_0/0.3)]">
      <span className="flex justify-between font-medium text-fg">
        Contributions
        <span className="tabular-nums">{total(counts)}</span>
      </span>
      {counts.map(
        (n, i) =>
          n > 0 && (
            <span
              key={DOMAINS[i]}
              className="flex items-center gap-2 text-fg-muted"
            >
              <span className={`size-2.5 rad-3 ${FILLS[DOMAINS[i]]}`} />
              <span className="flex-1">{DOMAINS[i]}</span>
              <span className="tabular-nums">{n}</span>
            </span>
          ),
      )}
    </span>
  );
}

/* Activity --------------------------------------------------------------- */

function Activity({ state, onChange }: ViewProps) {
  const { who, when, domain } = state;
  const entries = LOG.filter(
    (entry) =>
      (who === "all" || entry.who === who) &&
      (when === "any" || entry.day === when) &&
      (domain === "all" || entry.domain === domain),
  );
  return (
    <section
      data-focus="activity"
      className="flex w-[calc(var(--u)*660)] flex-none flex-col"
    >
      <header className="flex items-center justify-between">
        <p className="fs-18 font-medium text-fg">Activity</p>
        <Filter state={state} onChange={onChange} />
      </header>
      <ul className="flex min-h-0 flex-1 flex-col gap-6.75 overflow-hidden pt-7">
        {entries.map((entry) => (
          <LogEntry key={entry.who + entry.time} entry={entry} />
        ))}
        {entries.length === 0 && (
          <li className="fs-14 text-fg-muted">No activity matches.</li>
        )}
      </ul>
    </section>
  );
}

/** One button for every filter. It says how many are on. */
function Filter({ state, onChange }: ViewProps) {
  const { who, when, domain } = state;
  const on = [who !== "all", when !== "any", domain !== "all"].filter(
    Boolean,
  ).length;
  return (
    <span className="relative">
      <Button icon="filter" onPress={toggle(state, "filter", onChange)}>
        {on === 0 ? "Filter" : `Filter (${on})`}
      </Button>
      {state.menu === "filter" && (
        <span className="absolute top-full right-0 z-10 mt-2 flex w-[calc(var(--u)*340)] flex-col gap-5 rad-14 border border-fg/8 bg-surface p-5 shadow-[0_16px_40px_-16px_rgb(0_0_0/0.3)]">
          <Choices
            title="Contributor"
            options={[
              { value: "all", label: "Everyone" },
              ...CONTRIBUTORS.map(({ id, person }) => ({
                value: id,
                label: person?.name ?? "Comb",
              })),
            ]}
            value={who}
            onSelect={(next) => onChange?.({ who: next })}
          />
          <Choices
            title="Date"
            options={[
              { value: "any", label: "Any time" },
              { value: "today", label: "Today" },
              { value: "yesterday", label: "Yesterday" },
            ]}
            value={when}
            onSelect={(next) => onChange?.({ when: next })}
          />
          <Choices
            title="Domain"
            options={[
              { value: "all", label: "All" },
              ...DOMAINS.map((value) => ({ value, label: value })),
            ]}
            value={domain}
            onSelect={(next) => onChange?.({ domain: next })}
          />
          {on > 0 && (
            <span
              data-option="clear"
              onClick={() => onChange?.(NO_FILTER)}
              className="self-start fs-13 text-fg-muted"
            >
              Clear filters
            </span>
          )}
        </span>
      )}
    </span>
  );
}

/** One filter's options, with the chosen one filled. */
function Choices<T extends string>({
  title,
  options,
  value,
  onSelect,
}: {
  title: string;
  options: Option<T>[];
  value: T;
  onSelect: (value: T) => void;
}) {
  return (
    <span className="flex flex-col gap-2">
      <span className="fs-12 text-fg-subtle">{title}</span>
      <span className="flex flex-wrap gap-1.5">
        {options.map((option) => (
          <span
            key={option.value}
            data-option={option.value}
            onClick={() => onSelect(option.value)}
            className={`rad-8 px-2.5 py-1.5 fs-13 leading-none ${
              option.value === value ? "bg-fg text-page" : "bg-fg/5 text-fg"
            }`}
          >
            {option.label}
          </span>
        ))}
      </span>
    </span>
  );
}

/**
 * One thing that happened, as a line of running text that wraps. Everyone
 * it names carries their avatar, since a project can have two people with
 * the same name.
 */
function LogEntry({ entry }: { entry: Entry }) {
  const { who, did, time, domain, words } = entry;
  return (
    <li className="fs-14 leading-[1.7] text-fg/85">
      <Name id={who} titles />{" "}
      {/* Splitting on {id} leaves the ids at the odd places. */}
      {did.split(/\{(\w+)\}/).map((part, i) =>
        i % 2 ? (
          // A little more room, so the avatar doesn't crowd the word before.
          <span key={i} className="ml-1">
            <Name id={part as ContributorId} />
          </span>
        ) : (
          part
        ),
      )}{" "}
      <span className="ml-1 whitespace-nowrap text-fg-muted">{time}</span>
      {/* The domain and, for edits to the paper, the words that changed. */}
      <span className="ml-2 inline-flex gap-1.5 rounded-full bg-fg/5 px-1.5 py-[calc(var(--u)*3)] align-[0.08em] fs-11 leading-none font-medium whitespace-nowrap text-fg-muted tabular-nums">
        {domain}
        {words && (
          <span className="flex gap-1">
            <span className="text-(--teal-deep) dark:text-tissue-teal">
              +{words[0]}
            </span>
            {/* The danger red, halfway to the pill's own grey: a removal is
                everyday work, not a warning. */}
            {words[1] > 0 && (
              <span className="text-[color-mix(in_oklab,var(--danger)_50%,var(--fg-muted))]">
                −{words[1]}
              </span>
            )}
          </span>
        )}
      </span>
    </li>
  );
}
