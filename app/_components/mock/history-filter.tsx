import type { ReactNode } from "react";
import { Count, tabButton } from "./app-window";
import { ContributorAvatar } from "./contributor-avatar";
import { Button } from "./controls";
import {
  CONTRIBUTORS,
  type ContributorId,
  type Domain,
  DOMAINS,
  MONTHS,
  PROJECT_START,
  readable,
  TODAY,
} from "./history-data";
import { type Entry, LOG } from "./history-log";
import { Icon } from "./lucide";

/*
 * The activity log's filter: one button that opens three rows
 * under the log's header, above its entries, so the log stays in view.
 * Contributors are searched, not listed, since a paper can have a hundred;
 * dates are a range that starts out as the paper's whole life; domains are
 * few and fixed, so they're picked like tabs.
 */

export type FilterState = {
  /** Nobody picked means everyone. */
  who: ContributorId[];
  /** What's typed in the contributor search. */
  query: string;
  /** Draws the search as focused, for a scene that can't really focus it. */
  searching?: boolean;
  /** Days as YYYY-MM-DD, both included. */
  from: string;
  to: string;
  /** The end of the range being picked, if the calendar is open. */
  picking?: "from" | "to";
  /** The month the calendar shows, as YYYY-MM. */
  month: string;
  /** None picked means all. */
  domains: Domain[];
};

export const NO_FILTER: FilterState = {
  who: [],
  query: "",
  searching: false,
  from: PROJECT_START,
  to: TODAY,
  picking: undefined,
  month: TODAY.slice(0, 7),
  domains: [],
};

export function matches(entry: Entry, filter: FilterState) {
  const { who, from, to, domains } = filter;
  return (
    (who.length === 0 || who.includes(entry.who)) &&
    entry.date >= from &&
    entry.date <= to &&
    (domains.length === 0 || domains.includes(entry.domain))
  );
}

type Change = (patch: Partial<FilterState>) => void;
type RowProps = { state: FilterState; onChange?: Change };

/** How many of the three filters are on. */
function count({ who, from, to, domains }: FilterState) {
  return [
    who.length > 0,
    from !== PROJECT_START || to !== TODAY,
    domains.length > 0,
  ].filter(Boolean).length;
}

/** Opens and closes the filters, and says how many are on. */
export function FilterButton({
  state,
  open,
  onToggle,
}: {
  state: FilterState;
  open: boolean;
  onToggle?: () => void;
}) {
  const on = count(state);
  return (
    <span data-focus="filter">
      <Button icon={open ? "x" : "filter"} onPress={onToggle}>
        {on === 0 ? "Filter" : `Filter (${on})`}
      </Button>
    </span>
  );
}

/**
 * The filters themselves. The section grows open and pushes the log down.
 * It clips while it moves, then stops, so the search's suggestions and the
 * calendar can hang over the log.
 */
export function FilterSection({
  state,
  open,
  onChange,
}: RowProps & { open: boolean }) {
  return (
    <div
      className={`grid flex-none transition-[grid-template-rows,opacity,visibility] duration-300 ease-out motion-reduce:transition-none ${
        open ? "grid-rows-[1fr]" : "invisible grid-rows-[0fr] opacity-0"
      }`}
    >
      <div
        className={`relative z-10 min-h-0 ${
          open
            ? "overflow-visible [transition-behavior:allow-discrete] [transition:overflow_0s_300ms]"
            : "overflow-hidden"
        }`}
      >
        <div
          data-focus="filters"
          className="mt-4 mb-5 flex flex-col gap-4 rad-12 border border-fg/8 bg-fg/[0.015] p-5 fs-13 text-fg"
        >
          <Row label="Contributors">
            <ContributorSearch state={state} onChange={onChange} />
          </Row>
          <Row label="Dates">
            <DateRange state={state} onChange={onChange} />
          </Row>
          <Row label="Domains">
            <span className="flex items-center justify-between">
              <DomainTabs state={state} onChange={onChange} />
              {count(state) > 0 && (
                <span
                  data-option="clear"
                  onClick={() => onChange?.(NO_FILTER)}
                  className="whitespace-nowrap text-fg-muted"
                >
                  Clear filters
                </span>
              )}
            </span>
          </Row>
        </div>
      </div>
    </div>
  );
}

/** A filter's name on the left, and its field on the right. */
function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <span className="grid grid-cols-[calc(var(--u)*100)_1fr] items-center">
      <span className="fs-14 text-fg-muted">{label}</span>
      <span className="relative min-w-0">{children}</span>
    </span>
  );
}

const field = "rad-8 border border-fg/10 bg-surface";

/* Contributors ----------------------------------------------------------- */

/** A search field that holds the people picked so far as pills. */
function ContributorSearch({ state, onChange }: RowProps) {
  const { who, query, searching } = state;
  const typed = query.trim().toLowerCase();
  // Matches from the start of any of their names.
  const found = typed
    ? CONTRIBUTORS.filter(
        ({ id }) =>
          !who.includes(id) &&
          ` ${shortName(id).toLowerCase()}`.includes(` ${typed}`),
      )
    : [];
  const pick = (id: ContributorId) =>
    onChange?.({ who: [...who, id], query: "" });
  const drop = (id: ContributorId) =>
    onChange?.({ who: who.filter((other) => other !== id) });
  const placeholder = who.length === 0 ? "Everyone. Type to search" : "";

  return (
    <>
      <span
        data-focus="search"
        className={`${field} flex min-h-9 flex-wrap items-center gap-1.5 px-2 py-1 focus-within:border-fg/30 ${
          searching ? "border-fg/30!" : ""
        }`}
      >
        {who.length === 0 && (
          <Icon name="search" className="ml-1 size-4 text-fg-muted" />
        )}
        {who.map((id) => (
          <span
            key={id}
            className="flex items-center gap-1.5 rounded-full bg-fg/6 py-1 pr-2 pl-1 fs-12 leading-none whitespace-nowrap"
          >
            <ContributorAvatar id={id} size={16} />
            {shortName(id)}
            <span onClick={() => drop(id)}>
              <Icon name="x" className="size-3 text-fg-muted" />
            </span>
          </span>
        ))}
        {onChange ? (
          <input
            value={query}
            placeholder={placeholder}
            onChange={(e) =>
              onChange({ query: e.target.value, picking: undefined })
            }
            onKeyDown={(e) => {
              if (e.key === "Enter" && found[0]) pick(found[0].id);
              if (e.key === "Backspace" && !query && who.length > 0) {
                drop(who[who.length - 1]);
              }
            }}
            className="min-w-[calc(var(--u)*60)] flex-1 bg-transparent px-1 shadow-none! outline-none! placeholder:text-fg-subtle"
          />
        ) : (
          // In a scene, a drawing of the same: nothing to tab into.
          <span className="flex items-center px-1">
            {query}
            {searching && (
              <span className="h-4 w-[calc(var(--u)*1.5)] animate-pulse bg-fg" />
            )}
            {!query && <span className="text-fg-subtle">{placeholder}</span>}
          </span>
        )}
      </span>
      {typed && (
        <span className="absolute inset-x-0 top-full z-10 mt-1.5 flex flex-col rad-12 border border-fg/8 bg-surface p-1.5 shadow-[0_16px_40px_-16px_rgb(0_0_0/0.3)]">
          {found.map(({ id, name }, i) => (
            <span
              key={id}
              data-option={id}
              onClick={() => pick(id)}
              // The first is what Enter picks.
              className={`flex items-center gap-2 rad-8 px-2 py-2 ${
                i === 0 ? "bg-fg/6" : ""
              }`}
            >
              <ContributorAvatar id={id} size={18} />
              {name}
            </span>
          ))}
          {found.length === 0 && (
            <span className="px-2 py-2 text-fg-muted">
              No contributors found
            </span>
          )}
        </span>
      )}
    </>
  );
}

function shortName(id: ContributorId) {
  return CONTRIBUTORS.find((c) => c.id === id)?.person?.name ?? "Comb";
}

/* Dates ------------------------------------------------------------------ */

/** A start date and an end date; either opens the calendar to change it. */
function DateRange({ state, onChange }: RowProps) {
  const { from, to, picking } = state;
  const end = (which: "from" | "to") => (
    <span
      data-focus={which}
      onClick={() =>
        onChange?.({
          query: "",
          picking: picking === which ? undefined : which,
          month: state[which].slice(0, 7),
        })
      }
      className={`${field} flex h-9 flex-1 items-center gap-2 px-3 whitespace-nowrap tabular-nums ${
        picking === which ? "border-fg/30!" : ""
      }`}
    >
      <Icon name="calendar" className="size-4 text-fg-muted" />
      {readable(which === "from" ? from : to)}
    </span>
  );
  return (
    <>
      <span className="flex items-center gap-2">
        {end("from")}
        <Icon name="arrowRight" className="size-4 text-fg-muted" />
        {end("to")}
      </span>
      {picking && <Calendar state={state} onChange={onChange} />}
    </>
  );
}

/** A month of days, with the range filled in from end to end. */
function Calendar({ state, onChange }: RowProps) {
  const { from, to, picking, month } = state;
  const [year, number] = month.split("-").map(Number);
  const length = new Date(Date.UTC(year, number, 0)).getUTCDate();
  // Weeks start on Monday.
  const lead = (new Date(Date.UTC(year, number - 1, 1)).getUTCDay() + 6) % 7;
  // The start can't pass the end, nor the end the start.
  const min = picking === "from" ? PROJECT_START : from;
  const max = picking === "from" ? to : TODAY;

  const turn = (by: number) => {
    const next = new Date(Date.UTC(year, number - 1 + by, 1));
    return next.toISOString().slice(0, 7);
  };
  const arrow = (by: 1 | -1) => {
    const next = turn(by);
    const open = next >= PROJECT_START.slice(0, 7) && next <= TODAY.slice(0, 7);
    return (
      <span
        onClick={() => open && onChange?.({ month: next })}
        className={`flex size-7 items-center justify-center rad-8 ${
          open ? "bg-fg/5 text-fg" : "text-fg-subtle"
        }`}
      >
        <Icon
          name={by === 1 ? "chevronRight" : "chevronLeft"}
          className="size-4"
        />
      </span>
    );
  };

  return (
    <span
      className={`absolute top-full z-10 mt-1.5 flex w-[calc(var(--u)*268)] flex-col rad-12 border border-fg/8 bg-surface p-3 shadow-[0_16px_40px_-16px_rgb(0_0_0/0.3)] ${
        picking === "from" ? "left-0" : "right-0"
      }`}
    >
      <span className="flex items-center justify-between pb-2">
        {arrow(-1)}
        <span className="font-medium">
          {MONTHS[number - 1]} {year}
        </span>
        {arrow(1)}
      </span>
      <span className="grid grid-cols-7 gap-y-0.5 text-center">
        {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((name) => (
          <span key={name} className="py-1.5 fs-11 text-fg-subtle">
            {name}
          </span>
        ))}
        {Array.from({ length }, (_, i) => {
          const day = `${month}-${String(i + 1).padStart(2, "0")}`;
          const open = day >= min && day <= max;
          const edge = day === from || day === to;
          const inside = day > from && day < to;
          return (
            <span
              key={day}
              data-day={day}
              onClick={() =>
                open &&
                onChange?.(
                  picking === "from"
                    ? { from: day, picking: "to", month: to.slice(0, 7) }
                    : { to: day, picking: undefined },
                )
              }
              style={i === 0 ? { gridColumnStart: lead + 1 } : undefined}
              className={`py-1.5 fs-12 tabular-nums ${
                edge
                  ? "rad-8 bg-fg text-page"
                  : inside
                    ? "bg-fg/6"
                    : open
                      ? ""
                      : "text-fg-subtle"
              }`}
            >
              {i + 1}
            </span>
          );
        })}
      </span>
    </span>
  );
}

/* Domains ---------------------------------------------------------------- */

/**
 * Any number of domains, picked like tabs; picking none, or All, clears
 * them. Each says how many entries it holds, given the other filters.
 */
function DomainTabs({ state, onChange }: RowProps) {
  const { domains } = state;
  const entries = LOG.filter((e) => matches(e, { ...state, domains: [] }));
  const tab = (label: string, n: number, chosen: boolean, next: Domain[]) => (
    <span
      key={label}
      data-option={label}
      onClick={() => onChange?.({ domains: next })}
      className={`px-2.5 ${tabButton(chosen)}`}
    >
      {label}
      <Count n={n} />
    </span>
  );
  return (
    <span className="flex flex-wrap gap-1.5">
      {tab("All", entries.length, domains.length === 0, [])}
      {DOMAINS.map((domain) => {
        const chosen = domains.includes(domain);
        return tab(
          domain,
          entries.filter((e) => e.domain === domain).length,
          chosen,
          chosen ? domains.filter((d) => d !== domain) : [...domains, domain],
        );
      })}
    </span>
  );
}
