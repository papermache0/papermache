import { people, type Person } from "./primitives";

/*
 * What the History tab is about: the paper's contributors, the domains
 * their work falls in, and the time it covers. All illustrative.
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

/* Time ------------------------------------------------------------------- */

// The paper is sixty weeks old.
export const PROJECT_START = "2025-10-21";
export const TODAY = "2026-12-15";

export const MONTHS =
  "January February March April May June July August September October November December".split(
    " ",
  );

/** "2026-12-15" as "15 Dec 2026". */
export function readable(day: string) {
  const [year, month, date] = day.split("-").map(Number);
  return `${date} ${MONTHS[month - 1].slice(0, 3)} ${year}`;
}

export type Range = "4w" | "12w" | "year" | "all";
export const RANGES: { value: Range; label: string; days?: number }[] = [
  { value: "4w", label: "Last 4 weeks", days: 28 },
  { value: "12w", label: "Last 12 weeks", days: 84 },
  { value: "year", label: "Last year", days: 365 },
  { value: "all", label: "Lifetime" },
];

/* Counts ----------------------------------------------------------------- */

/** A number of contributions for each domain. */
export type Counts = number[];

export const total = (counts: Counts) => counts.reduce((a, b) => a + b, 0);
