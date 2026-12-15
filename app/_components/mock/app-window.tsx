"use client";

import { AnimatePresence, motion, useInView } from "motion/react";
import type { ReactNode, RefObject } from "react";
import { useEffect, useRef, useState } from "react";
import { CloudCheckIcon } from "../icons/animated/cloud-check";
import { PanelRightDockIcon } from "../icons/animated/panel-right-dock";
import { IconRail } from "./icon-rail";
import { MotionPreference } from "./motion-preference";
import {
  Avatar,
  Caret,
  cursorTones,
  Glyph,
  MockCanvas,
  people,
} from "./primitives";
import { useReducedMotion } from "./use-reduced-motion";

/*
 * The hero illustration: papermache at desktop size (1440 x 900), inside
 * a thin frosted glass frame that also holds the icon rail. One paper open
 * in the editor with a co-author in it, and the viewer's private
 * scratchpad beside it. Inside the window, groups are set apart by space and
 * tone, not lines; only the chart in the article has a border.
 *
 * Once it scrolls into view it plays a short scene on a loop: the viewer's
 * pointer moves to the gap above the introduction, clicks "Insert the
 * abstract", the abstract writes itself in, the viewer reads it, ticks the
 * matching item in the scratchpad and types a new idea there. Meanwhile Wen
 * Li types into the introduction at a human pace, typos and all. After a
 * pause the page resets and the scene plays again. Visitors who prefer
 * reduced motion see the finished state.
 */

const TITLE =
  "An empirical study of cover crops and soil carbon in smallholder maize systems";

// Who is in the draft now (online) and who has gone idle (away). Mildred is
// the viewer; Meshach and Wen are editing; Leo has stepped away.
export const AUTHORS = [
  {
    person: people.mildred,
    name: people.mildred.fullName,
    presence: "online",
  },
  {
    person: people.meshach,
    name: people.meshach.fullName,
    presence: "online",
  },
  { person: people.wen, name: people.wen.fullName, presence: "online" },
  { person: people.leo, name: people.leo.fullName, presence: "away" },
] as const;

const ABSTRACT =
  "We measured soil organic carbon in 48 paired plots across three districts over three seasons, comparing maize grown with and without a legume cover crop. Plots under a cover crop held more carbon at every depth, with the largest gain in the top 10 cm. The effect held in every district but was smaller below 20 cm, where three seasons may be too short to see change.";
export const ABSTRACT_WORDS = ABSTRACT.split(" ");

/** A step of someone typing: keys, backspaces, or a pause to think. */
export type Keystroke = { type: string } | { back: number } | { pause: number };
export type Frame = { text: string; wait: number };

/**
 * Expands a typing script into the text after each key and the wait before
 * it. `pace` is the average ms per key; each key varies around it, the same
 * way every run, so typing looks human but stays predictable.
 */
export function keystrokes(script: Keystroke[], pace: number): Frame[] {
  const frames: Frame[] = [];
  let text = "";
  let carry = 0;
  const vary = (i: number) => {
    const n = Math.sin(i * 12.9898) * 43758.5453;
    return 0.55 + 0.9 * (n - Math.floor(n));
  };
  for (const step of script) {
    if ("pause" in step) {
      carry += step.pause;
    } else if ("type" in step) {
      for (const char of step.type) {
        text += char;
        frames.push({ text, wait: carry + pace * vary(frames.length) });
        carry = 0;
      }
    } else {
      for (let i = 0; i < step.back; i++) {
        text = text.slice(0, -1);
        frames.push({ text, wait: carry + pace * 0.5 });
        carry = 0;
      }
    }
  }
  return frames;
}

// Wen Li, adding to the end of the introduction's first paragraph.
export const WEN_TYPING = keystrokes(
  [
    { pause: 1600 },
    { type: " Restoring even part of that carbon could" },
    { pause: 500 },
    { back: 5 },
    { type: "would offset a large share of farm emisi" },
    { pause: 400 },
    { back: 2 },
    { type: "ssions." },
    { pause: 2600 },
    { type: " The open question is how fsat" },
    { pause: 450 },
    { back: 3 },
    { type: "ast, and how deep." },
  ],
  115,
);

// The viewer, adding an idea to the scratchpad.
export const IDEA_TYPING = keystrokes(
  [
    { pause: 300 },
    { type: "Reuse the abstarct" },
    { pause: 400 },
    { back: 4 },
    { type: "ract for the funder update." },
  ],
  95,
);

/**
 * Plays a typing script while `active`, and clears it when not. Reports the
 * text so far and whether the script has finished.
 */
export function useTyping(frames: Frame[], active: boolean) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (!active) {
      const timer = setTimeout(() => setIndex(0), 0);
      return () => clearTimeout(timer);
    }
    let i = 0;
    let timer: ReturnType<typeof setTimeout>;
    const next = () => {
      setIndex(i);
      if (i >= frames.length) return;
      timer = setTimeout(() => {
        i += 1;
        next();
      }, frames[i].wait);
    };
    timer = setTimeout(next, 0);
    return () => clearTimeout(timer);
  }, [frames, active]);
  return {
    text: active && index > 0 ? frames[index - 1].text : "",
    done: active && index >= frames.length,
  };
}

/** Where the scene is. Each step follows the one before it. */
type Phase =
  | "idle" // waiting to start
  | "approach" // pointer moving to the gap
  | "offer" // "Insert the abstract" is showing
  | "hover" // the pointer is over it
  | "press" // the button is being clicked
  | "writing" // the abstract is streaming in
  | "written" // reading it, then moving to the scratchpad
  | "ticked" // the to-do is checked; moving to the ideas
  | "noting" // typing a new idea
  | "noted" // done; holding before the reset
  | "resetting"; // everything typed fades out before the next run

const ORDER: Phase[] = [
  "idle",
  "approach",
  "offer",
  "hover",
  "press",
  "writing",
  "written",
  "ticked",
  "noting",
  "noted",
  "resetting",
];

/** Whether `phase` is at or past `from`, and not past `to`. */
function between(phase: Phase, from: Phase, to: Phase) {
  const i = ORDER.indexOf(phase);
  return i >= ORDER.indexOf(from) && i <= ORDER.indexOf(to);
}

export type Point = { x: number; y: number; visible: boolean };

/** How long a pointer move takes, in seconds: an unhurried hand. */
export const MOVE = 1.5;

export function AppWindow() {
  const windowRef = useRef<HTMLDivElement>(null);
  const slotRef = useRef<HTMLDivElement>(null);
  const todoRef = useRef<HTMLSpanElement>(null);
  const ideasRef = useRef<HTMLUListElement>(null);
  const reduceMotion = useReducedMotion();
  const inView = useInView(windowRef, { once: true, amount: 0.6 });

  const [run, setRun] = useState(0);
  const [phase, setPhase] = useState<Phase>("idle");
  const [wordCount, setWordCount] = useState(0);
  const [pointer, setPointer] = useState<Point | null>(null);
  // Counts clicks, so the pointer can dip each time.
  const [clicks, setClicks] = useState(0);

  // Reduced motion: no scene, just the finished state.
  const shown: Phase = reduceMotion ? "noted" : phase;
  const shownWords = reduceMotion ? ABSTRACT_WORDS.length : wordCount;

  // Wen types from the start of each run; the viewer's idea once the
  // to-do is ticked.
  const wen = useTyping(WEN_TYPING, between(phase, "approach", "noted"));
  const idea = useTyping(IDEA_TYPING, between(phase, "noting", "noted"));
  const wenText = reduceMotion ? WEN_TYPING.at(-1)!.text : wen.text;
  const ideaText = reduceMotion ? IDEA_TYPING.at(-1)!.text : idea.text;

  /** A visible point inside an element, relative to the window. */
  function pointIn(
    ref: RefObject<HTMLElement | null>,
    fx: number,
    fy: number,
  ): Point | null {
    const frame = windowRef.current?.getBoundingClientRect();
    const target = ref.current?.getBoundingClientRect();
    if (!frame || !target) return null;
    return {
      x: target.left - frame.left + target.width * fx,
      y: target.top - frame.top + target.height * fy,
      visible: true,
    };
  }

  // Up to the click. Starts again each run.
  useEffect(() => {
    if (!inView || reduceMotion) return;
    const frame = windowRef.current?.getBoundingClientRect();
    if (!frame) return;
    const timers = [
      // Place the pointer low on the page while hidden, then show it.
      setTimeout(() => {
        setPointer({
          x: frame.width * 0.72,
          y: frame.height * 0.85,
          visible: false,
        });
        setPhase("approach");
      }, 600),
      setTimeout(() => setPointer((p) => p && { ...p, visible: true }), 700),
      setTimeout(() => setPointer(pointIn(slotRef, 0.5, 0.5)), 1300),
      // The button shows as the pointer nears the gap.
      setTimeout(() => setPhase("offer"), 2300),
      // The pointer arrives over the button, which fills as on hover.
      setTimeout(() => setPhase("hover"), 2700),
      setTimeout(() => {
        setPhase("press");
        setClicks((n) => n + 1);
      }, 3500),
      setTimeout(() => setPhase("writing"), 3800),
      // Step out of the way into the margin while the abstract writes.
      setTimeout(() => setPointer(pointIn(slotRef, -0.14, 0.5)), 4200),
    ];
    return () => timers.forEach(clearTimeout);
  }, [inView, reduceMotion, run]);

  // Stream the abstract in, a word at a time.
  useEffect(() => {
    if (phase !== "writing") return;
    const interval = setInterval(() => {
      setWordCount((count) => {
        if (count + 1 >= ABSTRACT_WORDS.length) {
          clearInterval(interval);
          setPhase("written");
        }
        return Math.min(count + 1, ABSTRACT_WORDS.length);
      });
    }, 40);
    return () => clearInterval(interval);
  }, [phase]);

  // Read it, then over to the scratchpad to tick the to-do.
  useEffect(() => {
    if (phase !== "written") return;
    const timers = [
      setTimeout(() => setPointer(pointIn(todoRef, 0.5, 0.5)), 3500),
      setTimeout(
        () => {
          setPhase("ticked");
          setClicks((n) => n + 1);
        },
        3500 + MOVE * 1000 + 300,
      ),
    ];
    return () => timers.forEach(clearTimeout);
  }, [phase]);

  // Down to the ideas: click below the last one and type a new one, with
  // the pointer moved just aside.
  useEffect(() => {
    if (phase !== "ticked") return;
    const timers = [
      setTimeout(() => setPointer(pointIn(ideasRef, 0.3, 1.25)), 1000),
      setTimeout(
        () => {
          setPhase("noting");
          setClicks((n) => n + 1);
        },
        1000 + MOVE * 1000 + 200,
      ),
    ];
    return () => timers.forEach(clearTimeout);
  }, [phase]);

  useEffect(() => {
    if (phase !== "noting") return;
    const timer = setTimeout(
      () => setPointer(pointIn(ideasRef, 0.8, 1.9)),
      500,
    );
    return () => clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    if (phase === "noting" && idea.done) {
      const timer = setTimeout(() => setPhase("noted"), 600);
      return () => clearTimeout(timer);
    }
  }, [phase, idea.done]);

  // The pointer leaves; after a pause the page resets and the scene loops.
  useEffect(() => {
    if (phase === "noted") {
      const timers = [
        setTimeout(
          () => setPointer((p) => p && { ...p, visible: false }),
          1000,
        ),
        setTimeout(() => setPhase("resetting"), 4500),
      ];
      return () => timers.forEach(clearTimeout);
    }
    if (phase === "resetting") {
      const timer = setTimeout(() => {
        setWordCount(0);
        setPhase("idle");
        setRun((n) => n + 1);
      }, 700);
      return () => clearTimeout(timer);
    }
  }, [phase]);

  return (
    <MockCanvas width={1440} height={900}>
      <MotionPreference>
        {/* The frame: translucent and blurred, so the glow behind it shows
          through as frosted glass. Thin on three sides; the icon rail sets
          its width on the left. */}
        <div
          ref={windowRef}
          className="absolute inset-0 flex rad-20 border border-[rgb(255_255_255/0.7)] bg-[rgb(255_255_255/0.35)] py-1.5 pr-1.5 shadow-[inset_0_1px_0_rgb(255_255_255/0.6),0_30px_80px_-30px_rgb(0_0_0/0.25)] backdrop-blur-2xl backdrop-saturate-150 dark:border-[rgb(255_255_255/0.12)] dark:bg-[rgb(255_255_255/0.05)] dark:shadow-[inset_0_1px_0_rgb(255_255_255/0.08),0_30px_80px_-30px_rgb(0_0_0/0.9)]"
        >
          <IconRail />
          <div className="flex min-w-0 flex-1 overflow-hidden rad-14 bg-surface">
            <div className="flex min-w-0 flex-1 flex-col">
              <TitleBar />
              <Tabs />
              <Editor
                phase={shown}
                wordCount={shownWords}
                wenText={wenText}
                slotRef={slotRef}
              />
            </div>
            {/* Runs the full height of the window, beside everything else. */}
            <Scratchpad
              abstractDone={between(shown, "ticked", "noted")}
              todoRef={todoRef}
              idea={
                between(shown, "noting", "resetting")
                  ? { text: ideaText, typing: shown === "noting" }
                  : null
              }
              fading={shown === "resetting"}
              ideasRef={ideasRef}
            />
          </div>
          <Pointer at={pointer} clicks={clicks} />
        </div>
      </MotionPreference>
    </MockCanvas>
  );
}

/** The viewer's mouse pointer, labelled "You". */
export function Pointer({ at, clicks }: { at: Point | null; clicks: number }) {
  return (
    <motion.div
      className="pointer-events-none absolute top-0 left-0 z-10"
      initial={false}
      animate={
        at ? { x: at.x, y: at.y, opacity: at.visible ? 1 : 0 } : { opacity: 0 }
      }
      // Hidden, it jumps to its next start; shown, it glides there.
      transition={{
        duration: at?.visible ? MOVE : 0,
        ease: [0.45, 0, 0.15, 1],
        opacity: { duration: 0.4 },
      }}
    >
      {/* Remounts on each click, so it dips and springs back. */}
      <motion.div
        key={clicks}
        initial={{ scale: clicks ? 0.85 : 1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="origin-top-left"
      >
        <svg
          viewBox="0 0 16 16"
          className="size-6 drop-shadow-[0_1px_2px_rgb(0_0_0/0.3)]"
        >
          <path
            d="M2 1.5l11 6.2-4.9 1.2-2.4 4.6z"
            className="fill-ink-navy stroke-[#FFFFFF]"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
        <span
          className={`mt-0.5 ml-5 inline-block rounded-full px-3 py-1.5 fs-13 leading-none font-medium ${cursorTones.blue.flag}`}
        >
          You
        </span>
      </motion.div>
    </motion.div>
  );
}

/**
 * The breadcrumb strip. `scratchpad` adds the scratchpad's toggle at the
 * right end, for when the scratchpad is closed: it belongs to the page,
 * not to any tab.
 */
export function TitleBar({ scratchpad = false }: { scratchpad?: boolean }) {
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
      {scratchpad && (
        <span className="-mr-2 flex size-9 flex-none items-center justify-center rad-8 text-fg-muted">
          <PanelRightDockIcon className="size-4.5 [&>svg]:size-full" />
        </span>
      )}
    </div>
  );
}

// The writing first, then what it rests on (its data room, which holds its
// scripts too, and its sources), then the conversation about it, then its
// record, then everything else (settings, contributors, publishing) under
// More.
const TABS: { label: string; indicator?: ReactNode; unread?: boolean }[] = [
  { label: "Paper" },
  { label: "Data", indicator: <Doughnut used={0.32} /> },
  { label: "References", indicator: <Count n={42} /> },
  { label: "Discussions", indicator: <Count n={438} />, unread: true },
  { label: "History" },
  { label: "More" },
];

/** The look of a tab, shared with anything else that's picked like one. */
export function tabButton(selected: boolean) {
  return `flex h-7 items-center gap-2 rad-7 border fs-13 leading-none ${
    selected
      ? "border-fg/10 bg-fg/10 font-medium text-fg"
      : "border-fg/5 bg-fg/4 text-fg-muted"
  }`;
}

/**
 * The paper's sections, as small secondary buttons: a 5% fill of the text
 * colour and a faint border. The selected tab (Paper) doubles the fill and
 * strengthens its text.
 */
export function Tabs({ current = "Paper" }: { current?: string }) {
  return (
    <div className="flex flex-none items-center gap-1.5 px-5 pt-1 pb-3">
      {TABS.map(({ label, indicator, unread }) => {
        const selected = label === current;
        return (
          <span
            key={label}
            data-tab={label}
            className={`relative px-3 ${tabButton(selected)}`}
          >
            {label}
            {indicator}
            {/* Unread messages: a dot on the corner, like the bell's. */}
            {unread && !selected && (
              <span className="absolute -top-1 -right-1 size-2.5 rounded-full bg-tissue-blue ring-2 ring-surface" />
            )}
          </span>
        );
      })}
    </div>
  );
}

/** How much of the paper's data allowance is used, as a small ring. */
export function Doughnut({
  used,
  className = "size-3.5",
}: {
  used: number;
  className?: string;
}) {
  const r = 5;
  const circumference = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 14 14" className={`${className} -rotate-90`}>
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
export function Count({ n }: { n: number }) {
  return (
    <span className="fs-11 font-medium text-fg-subtle tabular-nums">
      {n.toLocaleString("en-US")}
    </span>
  );
}

export function Editor({
  phase,
  wordCount,
  wenText,
  slotRef,
}: {
  phase: Phase;
  wordCount: number;
  wenText: string;
  slotRef: RefObject<HTMLDivElement | null>;
}) {
  const teal = cursorTones.teal;
  const offering = phase === "offer" || phase === "hover" || phase === "press";
  const hasAbstract = between(phase, "writing", "noted");
  return (
    <main className="relative min-w-0 overflow-hidden">
      <article className="mx-auto w-[calc(var(--u)*640)] pt-10">
        <div className="flex items-center gap-3">
          <span className="fs-12 font-medium tracking-[0.06em] text-fg-subtle">
            DRAFT-260034
          </span>
          <span className="rounded-full bg-fg/8 px-2.5 py-1 fs-12 leading-none text-fg-muted">
            Private
          </span>
        </div>
        <h1 className="mt-3 fs-32 leading-[1.12] font-medium tracking-[-0.025em] text-fg">
          {TITLE}
        </h1>
        {/* Each author with their own avatar, which also sets the names
            apart. */}
        <ul className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-fg-muted">
          {AUTHORS.map(({ person, name, presence }) => (
            <li key={name} className="flex items-center gap-2">
              <Avatar person={person} size={20} presence={presence} />
              {name}
            </li>
          ))}
        </ul>

        {/* The gap where the abstract goes. */}
        <div ref={slotRef} className="mt-8 min-h-10">
          <AnimatePresence>
            {offering && (
              <motion.div
                key="insert"
                initial={{ opacity: 0, y: 4 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: phase === "press" ? 0.98 : 1,
                }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
                transition={{ duration: 0.3 }}
                className={`mx-auto flex h-7 w-[88%] items-center justify-center gap-2 rad-7 fs-13 font-medium text-fg transition-colors ${
                  phase === "press"
                    ? "bg-fg/10"
                    : phase === "hover"
                      ? "bg-fg/5"
                      : ""
                }`}
              >
                <Glyph name="sparkle" className="size-4" />
                Insert the abstract
              </motion.div>
            )}
          </AnimatePresence>
          <AnimatePresence>
            {hasAbstract && (
              // Generated, so it sits in its own container that can be
              // regenerated.
              <motion.section
                key="abstract"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="rad-12 bg-fg/4 px-6 pt-4 pb-5"
              >
                <div className="flex items-center justify-between">
                  <h2 className="fs-18 font-medium tracking-[-0.01em] text-fg">
                    Abstract
                  </h2>
                  <span className="-mr-2.5 flex h-7 items-center gap-1.5 rad-7 px-2.5 fs-12 text-fg-muted">
                    <Glyph name="sparkle" className="size-3.5" />
                    Regenerate
                  </span>
                </div>
                <p className="mt-2 fs-15 leading-[1.9] text-fg/85">
                  {ABSTRACT_WORDS.slice(0, wordCount).join(" ")}
                  {phase === "writing" && (
                    <span className="ml-0.5 inline-block h-[1.1em] w-[calc(var(--u)*2)] translate-y-[0.2em] animate-pulse bg-fg" />
                  )}
                </p>
              </motion.section>
            )}
          </AnimatePresence>
        </div>

        <h2 className="mt-8 fs-18 font-medium tracking-[-0.01em] whitespace-pre text-fg">
          {"1.  Introduction"}
        </h2>
        <p data-focus="intro" className="mt-3 fs-15 leading-[1.9] text-fg/85">
          Soils hold more carbon than the atmosphere and all plant life
          combined, and small changes in how farmland is managed can move a
          great deal of it. Across sub-Saharan Africa, most maize is grown on
          plots of under two hectares, where residue is grazed or burned and
          soil carbon has fallen for decades.
          {/* Wen Li, typing here now. */}
          <span
            className={`transition-opacity duration-500 ${
              phase === "resetting" ? "opacity-0" : ""
            }`}
          >
            {wenText}
          </span>
          <Caret person={people.wen} label="Dr. Wen Li, PhD" />
        </p>

        <figure className="mt-7 rad-12 border border-line p-6">
          <Chart />
          <figcaption className="mt-4 fs-12 text-fg-muted">
            Figure 1. Soil organic carbon, 0 to 30 cm, by treatment and year.
          </figcaption>
        </figure>

        <p className="mt-7 fs-15 leading-[1.9] text-fg/85">
          Cover crops return residue to the soil at little cost, but evidence
          from smallholder systems is thin.{" "}
          <span className={`rad-2 ${teal.selection}`}>
            Most trials run for a single season
          </span>
          <Caret person={people.meshach} label="Meshach Ojo, MSc" /> and sample
          only the top 10 cm.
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
    <div className="flex h-48 items-end gap-8 border-b border-line px-2">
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
export function Scratchpad({
  abstractDone,
  todoRef,
  idea,
  fading,
  ideasRef,
}: {
  abstractDone: boolean;
  todoRef: RefObject<HTMLSpanElement | null>;
  /** The idea the viewer is adding, if they have started. */
  idea: { text: string; typing: boolean } | null;
  fading: boolean;
  ideasRef: RefObject<HTMLUListElement | null>;
}) {
  const todos = [
    { text: "Check bulk density outliers in plots 31 to 34", done: true },
    { text: "Send Leo the updated plot_metadata.xlsx", done: true },
    { text: "Add the abstract", done: abstractDone, target: true },
    { text: "Ask Meshach if the 2026 cores used the same sieve", done: false },
    { text: "Rerun the bootstrap with 20,000 resamples", done: false },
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
                  ref={todo.target ? todoRef : undefined}
                  className={`mt-0.5 flex size-4 flex-none items-center justify-center rad-4 transition-colors ${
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
          <ul
            ref={ideasRef}
            className="flex list-disc flex-col gap-1.5 pl-4 marker:text-fg-subtle"
          >
            <li>Figure 1 might read better as a slope chart.</li>
            <li>A map of the 48 plots for the supplement.</li>
            {idea && (
              <li
                className={`transition-opacity duration-500 ${
                  fading ? "opacity-0" : ""
                }`}
              >
                {idea.text}
                {/* The viewer's own text caret: no name flag. */}
                {idea.typing && (
                  <span className="ml-px inline-block h-[1.1em] w-[calc(var(--u)*2)] translate-y-[0.2em] animate-pulse bg-tissue-blue" />
                )}
              </li>
            )}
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
