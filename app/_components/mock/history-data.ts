import { people, type Person } from "./primitives";

/*
 * What the History tab shows: the paper's contributors, how much each did
 * and in which domain, and the log of what happened. All illustrative,
 * and in step with the discussion and the data room.
 */

/**
 * The parts of a paper that work can change, in stacking order. Talking
 * about the paper isn't a change to it, so discussions aren't here.
 */
export const DOMAINS = ["Paper", "Data", "Admin", "Other"] as const;
export type Domain = (typeof DOMAINS)[number];

export type ContributorId =
  "mildred" | "meshach" | "wen" | "comb" | "leo" | "nia";

export const CONTRIBUTORS: {
  id: ContributorId;
  name: string;
  /** Absent for Comb, the agent. */
  person?: Person;
}[] = [
  { id: "mildred", name: people.mildred.fullName, person: people.mildred },
  { id: "meshach", name: people.meshach.fullName, person: people.meshach },
  { id: "wen", name: people.wen.fullName, person: people.wen },
  { id: "comb", name: "Comb" },
  { id: "leo", name: people.leo.fullName, person: people.leo },
  { id: "nia", name: people.nia.fullName, person: people.nia },
];

/* Contributions over time ------------------------------------------------ */

/** A number of contributions for each domain. */
export type Counts = number[];

// The paper is 60 weeks old. Each person's usual mix of work in a week, by
// domain, and the day they joined.
const LIFETIME = 420;
const HABITS: Record<ContributorId, { mix: Counts; joined: number }> = {
  mildred: { mix: [6, 2.5, 2.5, 1], joined: 0 },
  meshach: { mix: [1.5, 7.5, 0.4, 0.6], joined: 14 },
  wen: { mix: [5.5, 0.8, 0.2, 0.8], joined: 120 },
  comb: { mix: [1, 3.4, 0, 1.6], joined: 260 },
  leo: { mix: [1.4, 0.3, 0.5, 0.3], joined: 0 },
  nia: { mix: [1.3, 0, 0, 0.1], joined: 350 },
};

/** A steady stand-in for randomness, so every render draws the same. */
function noise(seed: number) {
  let n = Math.imul(seed ^ 0x9e3779b9, 0x85ebca6b);
  n = Math.imul(n ^ (n >>> 13), 0xc2b2ae35);
  return ((n ^ (n >>> 16)) >>> 0) / 2 ** 32;
}

function buildDays(id: ContributorId, index: number): Counts[] {
  const { mix, joined } = HABITS[id];
  return Array.from({ length: LIFETIME }, (_, day) =>
    mix.map((perWeek, domain) => {
      if (day < joined) return 0;
      const weekend = day % 7 > 4 ? 0.15 : 1.3;
      const season = 1 + 0.6 * Math.sin(day / 13 + index * 1.7 + domain);
      const expected = (perWeek / 7) * weekend * season;
      // Round up or down by chance, so small habits still show.
      return Math.floor(
        expected + noise(index * 100_003 + domain * 10_007 + day),
      );
    }),
  );
}

const DAYS = new Map(
  CONTRIBUTORS.map(({ id }, index) => [id, buildDays(id, index)]),
);

export type Range = "4w" | "12w" | "year" | "all";
export const RANGES: { value: Range; label: string; days: number }[] = [
  { value: "4w", label: "Last 4 weeks", days: 28 },
  { value: "12w", label: "Last 12 weeks", days: 84 },
  { value: "year", label: "Last year", days: 365 },
  { value: "all", label: "Lifetime", days: LIFETIME },
];

/** How much a contributor did in a range, for each domain. */
export function contributions(id: ContributorId, range: Range): Counts {
  const length = RANGES.find((r) => r.value === range)?.days ?? LIFETIME;
  const days = (DAYS.get(id) ?? []).slice(-length);
  return DOMAINS.map((_, d) => days.reduce((sum, day) => sum + day[d], 0));
}

export const total = (counts: Counts) => counts.reduce((a, b) => a + b, 0);

/* The log ---------------------------------------------------------------- */

export type When = "any" | "today" | "yesterday";

export type Entry = {
  who: ContributorId;
  /**
   * Reads on from the name: "edited Introduction". A contributor's id in
   * braces mentions them: "removed {leo} from the byline".
   */
  did: string;
  domain: Domain;
  day: "today" | "yesterday" | "earlier";
  /** Reads on from what they did: "12 min ago". */
  time: string;
  /** Words added and removed, for edits to the paper. */
  words?: [added: number, removed: number];
};

const entry = (
  who: ContributorId,
  did: string,
  domain: Domain,
  time: string,
  more: Pick<Entry, "words"> = {},
): Entry => ({
  who,
  did,
  domain,
  day: time.startsWith("yesterday")
    ? "yesterday"
    : time.includes(" at ")
      ? "earlier"
      : "today",
  time,
  ...more,
});

// Longer than the page, like the log of any paper this far along.
export const LOG: Entry[] = [
  entry("comb", "ran bootstrap_ci.py for {mildred}", "Data", "just now"),
  entry("wen", "edited Introduction", "Paper", "12 min ago", {
    words: [64, 21],
  }),
  entry("meshach", "added 576 rows to soil_cores_2026", "Data", "14 min ago"),
  entry("comb", "ran clean_cores.py for {meshach}", "Data", "1 hour ago"),
  entry("leo", "edited Methods", "Paper", "2 hours ago", { words: [58, 12] }),
  entry("nia", "edited Methods", "Paper", "3 hours ago", { words: [246, 83] }),
  entry(
    "mildred",
    "removed {nia} from the byline",
    "Admin",
    "yesterday at 5:26 pm",
  ),
  entry(
    "comb",
    "corrected 2 DOIs in References for {wen}",
    "Other",
    "yesterday at 4:01 pm",
  ),
  entry("wen", "wrote Introduction", "Paper", "yesterday at 3:02 pm", {
    words: [412, 0],
  }),
  entry(
    "mildred",
    "moved {leo} to last author",
    "Admin",
    "yesterday at 1:15 pm",
  ),
  entry("mildred", "ran fit_depth_model.py", "Data", "yesterday at 11:40 am"),
  entry("meshach", "replaced Figure 2", "Paper", "yesterday at 10:15 am"),
  entry("leo", "edited Results", "Paper", "yesterday at 9:30 am", {
    words: [120, 85],
  }),
  entry(
    "comb",
    "added 6 sources to References for {leo}",
    "Other",
    "13 Dec at 6:48 pm",
  ),
  entry(
    "mildred",
    "set the default machine to Standard",
    "Admin",
    "13 Dec at 4:20 pm",
  ),
  entry(
    "meshach",
    "added weather_daily to the database",
    "Data",
    "13 Dec at 2:05 pm",
  ),
  entry("wen", "edited Study area", "Paper", "12 Dec at 5:37 pm", {
    words: [93, 140],
  }),
  entry(
    "comb",
    "ran plot_depth_profile.py for {meshach}",
    "Data",
    "12 Dec at 3:12 pm",
  ),
  entry("mildred", "wrote Results", "Paper", "12 Dec at 11:08 am", {
    words: [684, 0],
  }),
  entry("meshach", "corrected 14 rows in plots", "Data", "11 Dec at 4:44 pm"),
  entry("leo", "edited Methods", "Paper", "11 Dec at 2:30 pm", {
    words: [75, 202],
  }),
  entry("mildred", "invited {nia} to the paper", "Admin", "10 Dec at 9:17 am"),
  entry(
    "meshach",
    "added bootstrap_ci.py to Scripts",
    "Data",
    "9 Dec at 3:51 pm",
  ),
  entry("wen", "wrote Study area", "Paper", "9 Dec at 10:26 am", {
    words: [356, 0],
  }),
];
