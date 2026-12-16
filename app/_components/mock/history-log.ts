import {
  type ContributorId,
  CONTRIBUTORS,
  type Counts,
  type Domain,
  DOMAINS,
  PROJECT_START,
  type Range,
  RANGES,
  readable,
  TODAY,
} from "./history-data";

/*
 * Everything that has happened to the paper, newest first. The last two
 * days and the turning points are written by hand, to agree with the
 * discussion and the data room; the rest is sixty weeks of everyday work,
 * made up from each person's habits. The log is the only record: the
 * contributors' bars and the filter's counts are counted from it.
 */

export type Entry = {
  who: ContributorId;
  /**
   * Reads on from the name: "edited Introduction". A contributor's id in
   * braces mentions them: "removed {leo} from the byline".
   */
  did: string;
  domain: Domain;
  /** The day it happened, as YYYY-MM-DD. */
  date: string;
  /** Reads on from what they did: "12 min ago". */
  time: string;
  /** Words added and removed, for edits to the paper. */
  words?: Words;
};

type Words = [added: number, removed: number];
/** Something done, before it's known when. */
type Deed = Pick<Entry, "did" | "words">;

/* The last two days ------------------------------------------------------ */

const recent =
  (date: string) =>
  (
    who: ContributorId,
    did: string,
    domain: Domain,
    time: string,
    words?: Words,
  ): Entry => ({ who, did, domain, date, time, words });
const today = recent(TODAY);
const yesterday = recent("2026-12-14");

const RECENT: Entry[] = [
  today("comb", "ran bootstrap_ci.py for {mildred}", "Data", "just now"),
  today("wen", "edited Introduction", "Paper", "12 min ago", [64, 21]),
  today("meshach", "added 576 rows to soil_cores_2026", "Data", "14 min ago"),
  today("comb", "ran clean_cores.py for {meshach}", "Data", "1 hour ago"),
  today("leo", "edited Methods", "Paper", "2 hours ago", [58, 12]),
  today("nia", "edited Methods", "Paper", "3 hours ago", [246, 83]),
  yesterday(
    "mildred",
    "moved the site map to the supplement",
    "Paper",
    "yesterday at 5:28 pm",
  ),
  yesterday(
    "mildred",
    "removed {nia} from the byline",
    "Admin",
    "yesterday at 5:26 pm",
  ),
  yesterday(
    "comb",
    "corrected 2 DOIs in References for {wen}",
    "Other",
    "yesterday at 4:01 pm",
  ),
  yesterday(
    "wen",
    "rewrote Introduction",
    "Paper",
    "yesterday at 3:02 pm",
    [412, 368],
  ),
  yesterday(
    "mildred",
    "moved {leo} to last author",
    "Admin",
    "yesterday at 1:15 pm",
  ),
  yesterday(
    "mildred",
    "ran fit_depth_model.py",
    "Data",
    "yesterday at 11:40 am",
  ),
  yesterday("meshach", "redrew Figure 1", "Paper", "yesterday at 10:15 am"),
  yesterday(
    "leo",
    "edited Results",
    "Paper",
    "yesterday at 9:30 am",
    [120, 85],
  ),
];

/* Earlier ---------------------------------------------------------------- */

/** An entry from before yesterday, with the minute of the day it was at. */
type Earlier = Entry & { minute: number };

function earlier(
  date: string,
  minute: number,
  who: ContributorId,
  domain: Domain,
  deed: Deed,
): Earlier {
  const hour = Math.floor(minute / 60);
  const clock = `${hour % 12 || 12}:${String(minute % 60).padStart(2, "0")} ${hour < 12 ? "am" : "pm"}`;
  // The year only where it isn't this one.
  const day = readable(date).replace(` ${TODAY.slice(0, 4)}`, "");
  return { who, domain, date, minute, time: `${day} at ${clock}`, ...deed };
}

/** The turning points, which the everyday work fits around. */
const MILESTONES = (
  [
    ["2025-10-21", "mildred", "Admin", "started the paper"],
    ["2025-10-22", "mildred", "Admin", "invited {leo} to the paper"],
    ["2025-11-04", "mildred", "Admin", "invited {meshach} to the paper"],
    ["2025-11-06", "meshach", "Data", "added soil_cores_2025 to the database"],
    ["2026-02-18", "mildred", "Admin", "invited {wen} to the paper"],
    ["2026-06-03", "mildred", "Admin", "marked the paper as submitted"],
    ["2026-07-08", "mildred", "Admin", "added {comb} to the paper"],
    ["2026-09-16", "mildred", "Admin", "marked the paper as in revision"],
    ["2026-10-06", "mildred", "Admin", "invited {nia} to the paper"],
    ["2026-12-09", "meshach", "Data", "added bootstrap_ci.py to Scripts"],
    ["2026-12-11", "meshach", "Data", "added weather_daily to the database"],
  ] as const
).map(([date, who, domain, did]) =>
  // First thing, before anyone they let in gets to work.
  earlier(date, 8 * 60 + 12, who, domain, { did }),
);

// Each person's usual mix of work in a week, by domain, and the day they
// joined, counted from the paper's first.
const HABITS: Record<ContributorId, { mix: Counts; joined: number }> = {
  mildred: { mix: [6, 2.5, 2.5, 1], joined: 0 },
  meshach: { mix: [1.5, 7.5, 0.4, 0.6], joined: 14 },
  wen: { mix: [5.5, 0.8, 0.2, 0.8], joined: 120 },
  comb: { mix: [1, 3.4, 0, 1.6], joined: 260 },
  leo: { mix: [1.4, 0.3, 0.5, 0.3], joined: 1 },
  nia: { mix: [1.3, 0, 0, 0.1], joined: 350 },
};

// What there is to work on, and the day it's first worked on.
const SECTIONS: [name: string, since: number, by: ContributorId[]][] = [
  ["Study area", 0, ["meshach", "wen", "mildred", "nia"]],
  ["Methods", 0, ["mildred", "meshach", "leo", "nia"]],
  ["Introduction", 20, ["wen", "mildred", "leo", "comb"]],
  ["Results", 100, ["mildred", "leo", "comb", "meshach"]],
  ["Discussion", 150, ["wen", "mildred", "leo", "comb"]],
];
const SCRIPTS: [name: string, since: number][] = [
  ["clean_cores.py", 17],
  ["fit_depth_model.py", 60],
  ["plot_depth_profile.py", 90],
];

/** A steady stand-in for randomness, so every render draws the same. */
function noise(seed: number) {
  let n = Math.imul(seed ^ 0x9e3779b9, 0x85ebca6b);
  n = Math.imul(n ^ (n >>> 13), 0xc2b2ae35);
  return ((n ^ (n >>> 16)) >>> 0) / 2 ** 32;
}

/** A run of steady numbers from one seed. */
function dice(seed: number) {
  let rolls = 0;
  const roll = () => noise(seed + ++rolls * 7_368_787);
  return {
    between: (low: number, high: number) =>
      low + Math.floor(roll() * (high - low + 1)),
    pick: <T>(from: readonly T[]) => from[Math.floor(roll() * from.length)],
  };
}
type Dice = ReturnType<typeof dice>;

/** Something a person might do to a part of the paper on a given day. */
function deed(
  who: ContributorId,
  domain: Domain,
  day: number,
  { between, pick }: Dice,
): Deed {
  const since = <T extends [string, number, ...unknown[]]>(list: T[]) =>
    list.filter(([, from]) => day >= from);
  const others = CONTRIBUTORS.map(({ id }) => id).filter(
    (id) => id !== who && id !== "comb" && HABITS[id].joined < day,
  );
  // Comb works for whoever asked.
  const asked =
    who === "comb" ? ` for {${pick(["mildred", "meshach", "wen"])}}` : "";
  const sections = since(SECTIONS).filter(([, , by]) => by.includes(who));
  const section = pick(sections.length > 0 ? sections : SECTIONS)[0];

  if (domain === "Paper") {
    if (day > 130 && who !== "comb" && between(1, 9) === 1) {
      return {
        did: pick([
          "redrew Figure 1",
          "redrew Figure 2",
          "edited the caption of Figure 1",
          "edited the caption of Figure 2",
          "edited the supplement",
        ]),
      };
    }
    // Drafts mostly grow; once it's submitted, they're mostly trimmed.
    const added = between(12, day < 225 ? 320 : 160);
    return {
      did: `edited ${section}${asked}`,
      words: [added, between(0, day < 225 ? 110 : 190)],
    };
  }
  if (domain === "Data") {
    // The plots are laid out before there are any cores.
    if (day < 17) return { did: `added ${between(4, 12)} rows to plots` };
    const script = pick(since(SCRIPTS))[0];
    if (who === "comb") return { did: `ran ${script}${asked}` };
    return {
      did: pick([
        `ran ${script}`,
        `ran ${script}`,
        `edited ${script}`,
        day < 90
          ? `added ${between(6, 18)} rows to soil_cores_2025`
          : `corrected ${between(2, 9)} rows in soil_cores_2025`,
        `corrected ${between(2, 14)} rows in plots`,
        `corrected ${between(2, 5)} rows in districts`,
      ]),
    };
  }
  if (domain === "Admin") {
    return {
      did: pick([
        "updated the funding statement",
        "updated the author contributions",
        "updated the data availability statement",
        "updated the keywords",
        "updated the paper's deadlines",
        // What only the lead can change.
        ...(who === "mildred"
          ? [
              "changed the default machine",
              ...others.map((id) => `updated {${id}}'s role`),
            ]
          : ["updated their affiliation"]),
      ]),
    };
  }
  return {
    did:
      pick([
        "added a source to References",
        "removed a source from References",
        `corrected ${between(2, 5)} DOIs in References`,
        "merged 2 duplicates in References",
        `updated a citation in ${section}`,
      ]) + asked,
  };
}

const DAY = 86_400_000;
const START = Date.parse(PROJECT_START);
/** The paper's days up to the hand-written ones. */
const EVERYDAY = (Date.parse(TODAY) - START) / DAY - 1;

function everyday(): Earlier[] {
  const entries: Earlier[] = [];
  CONTRIBUTORS.forEach(({ id }, person) => {
    const { mix, joined } = HABITS[id];
    for (let day = joined; day < EVERYDAY; day++) {
      const date = new Date(START + day * DAY);
      const weekend = date.getUTCDay() % 6 === 0 ? 0.15 : 1.3;
      DOMAINS.forEach((domain, d) => {
        const season = 1 + 0.6 * Math.sin(day / 13 + person * 1.7 + d);
        const expected = (mix[d] / 7) * weekend * season;
        const seed = person * 100_003 + d * 10_007 + day;
        // Round up or down by chance, so small habits still show.
        const times = Math.floor(expected + noise(seed));
        for (let i = 0; i < times; i++) {
          const rolls = dice(seed * 31 + i);
          entries.push(
            earlier(
              date.toISOString().slice(0, 10),
              rolls.between(8 * 60 + 30, 18 * 60 + 50),
              id,
              domain,
              deed(id, domain, day, rolls),
            ),
          );
        }
      });
    }
  });
  return entries;
}

export const LOG: Entry[] = [
  ...RECENT,
  ...[...MILESTONES, ...everyday()].sort((a, b) =>
    a.date === b.date ? b.minute - a.minute : a.date < b.date ? 1 : -1,
  ),
];

/* Contributions ---------------------------------------------------------- */

/** How much a contributor did in a range, for each domain. */
export function contributions(id: ContributorId, range: Range): Counts {
  const days = RANGES.find((r) => r.value === range)?.days;
  const from = days
    ? new Date(Date.parse(TODAY) - (days - 1) * DAY).toISOString().slice(0, 10)
    : PROJECT_START;
  const mine = LOG.filter((e) => e.who === id && e.date >= from);
  return DOMAINS.map(
    (domain) => mine.filter((e) => e.domain === domain).length,
  );
}
