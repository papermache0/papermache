"use client";

import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  ABSTRACT_WORDS,
  AUTHORS,
  Editor,
  keystrokes,
  MOVE,
  type Point,
  Pointer,
  Tabs,
  TitleBar,
  useTyping,
  WEN_TYPING,
} from "./app-window";
import { IconRail } from "./icon-rail";
import { MotionPreference } from "./motion-preference";
import { Avatar, Glyph, MockCanvas, people, type Person } from "./primitives";

/*
 * The "Collaborate" card: the hero's papermache window, close up, with a
 * camera that glides after the viewer's pointer.
 *
 * On a loop while it's on screen: Wen types in the paper; the viewer opens
 * Discussions and reads the thread; types a message that mentions the
 * agent Comb and a script, and sends it; Comb works on it, then replies and
 * mentions Meshach. Visitors who prefer reduced motion see the finished
 * thread.
 */

type Phase =
  | "paper" // Wen typing in the draft
  | "tabs" // heading to the Discussions tab
  | "discussion" // reading the thread
  | "focus" // the message box is focused, still empty
  | "typing" // the viewer types their message
  | "sent" // the message is in the thread
  | "working" // Comb is on it
  | "replied"; // Comb has answered

type Camera = { scale: number; x: string; y: string };
const FULL: Camera = { scale: 1, x: "0%", y: "0%" };

/** The stage's height over the app's: 560/960 over 900/1440. */
const STAGE = 560 / 960 / (900 / 1440);

const PLACEHOLDER = `Use "@" for mentions and "/" for references.`;

type Seed = {
  from: Person | "comb";
  mine?: boolean;
  time: string;
  text: string;
};

// The tail of the thread's 438 messages: yesterday's run off the top, then
// a divider where today's begin.
const YESTERDAY: Seed[] = [
  {
    from: people.wen,
    time: "3:05 pm",
    text: "The introduction is up. I kept the framing on smallholder systems, not cover crops in general.",
  },
  {
    from: people.leo,
    time: "3:40 pm",
    text: "Good. Keep the second paragraph short. The reviewers know the background.",
  },
  {
    from: "comb",
    time: "4:02 pm",
    text: "I checked the references in the introduction. Two DOIs were wrong, and I've fixed them.",
  },
  {
    from: people.meshach,
    time: "5:18 pm",
    text: "Figure 2 still uses the 2023 cores only. I'll redraw it once the 2024 data is in.",
  },
  {
    from: people.mildred,
    mine: true,
    time: "5:30 pm",
    text: "Thanks. I've moved the site map to the supplement to make room.",
  },
];
const TODAY: Seed[] = [
  {
    from: people.leo,
    time: "2 h",
    text: "Reviewer 2 will push on equivalent soil mass. Can we answer it in Methods instead of the response letter?",
  },
  {
    from: people.wen,
    time: "1 h",
    text: "Agreed. I'm setting it up in the introduction now.",
  },
  {
    from: people.meshach,
    time: "12 min",
    text: "The 2024 cores are in the database. Same protocol as 2023.",
  },
];

const MESSAGE =
  "@Comb rerun /bootstrap_ci.py with the 2024 cores and tell us if the depth effect still holds.";

const REPLY =
  "Done. The gain in the top 10 cm holds at 8.4 t C/ha (95% CI 6.1 to 10.7), but below 20 cm the interval still crosses zero. @Meshach Ojo, were the 2024 cores sieved at 2 mm, like 2023?";

// The viewer's message, typed quickly: there's nothing to read until it's
// sent. Each short pause lets the mention list show.
const MESSAGE_TYPING = keystrokes(
  [
    { pause: 200 },
    { type: "@Co" },
    { pause: 600 },
    { type: "mb rerun /boot" },
    { pause: 600 },
    { type: "strap_ci.py with the 2024 cores and tell us if the depth efect" },
    { pause: 250 },
    { back: 4 },
    { type: "ffect still holds." },
  ],
  28,
);
const TYPING_MS = MESSAGE_TYPING.reduce((sum, frame) => sum + frame.wait, 0);

export function WriteScene() {
  const rootRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const inView = useInView(rootRef, { amount: 0.4 });

  const [run, setRun] = useState(0);
  const [phase, setPhase] = useState<Phase>("paper");
  const [camera, setCamera] = useState<Camera>(FULL);
  const [pointer, setPointer] = useState<Point | null>(null);
  const [clicks, setClicks] = useState(0);

  const frozen = reduceMotion;
  const shown: Phase = frozen ? "replied" : phase;
  const wen = useTyping(WEN_TYPING, phase === "paper" || phase === "tabs");
  const draft = useTyping(MESSAGE_TYPING, phase === "typing");

  /** An element in the app, by its data-focus or data-tab. */
  function find(selector: string) {
    return worldRef.current?.querySelector<HTMLElement>(selector) ?? null;
  }

  /** Where an element sits in the app, unaffected by the camera's zoom. */
  function offsetIn(el: HTMLElement) {
    let x = 0;
    let y = 0;
    let node: HTMLElement | null = el;
    while (node && node !== worldRef.current) {
      x += node.offsetLeft;
      y += node.offsetTop;
      node = node.offsetParent as HTMLElement | null;
    }
    return { x, y };
  }

  function pointAt(selector: string, fx = 0.5, fy = 0.5): Point | null {
    const el = find(selector);
    if (!el) return null;
    const { x, y } = offsetIn(el);
    return {
      x: x + el.offsetWidth * fx,
      y: y + el.offsetHeight * fy,
      visible: true,
    };
  }

  /**
   * A camera that puts a point of an element at (cx, cy) of the stage, at
   * `scale`, never showing past the app's edges. cx sits left of centre:
   * at rest the card shows only the left part of the stage. `pastBottom`
   * lets it rise past the app's bottom edge, which falls in the card's
   * fade, so things at the bottom of the app can sit clear of the fade.
   */
  function cameraOn(
    selector: string,
    scale: number,
    fx = 0.5,
    fy = 0.5,
    cx = 0.42,
    cy = 0.4,
    pastBottom = false,
  ): Camera {
    const world = worldRef.current;
    const el = find(selector);
    if (!world || !el) return FULL;
    const { x, y } = offsetIn(el);
    const px = (x + el.offsetWidth * fx) / world.offsetWidth;
    const py = (y + el.offsetHeight * fy) / world.offsetHeight;
    const tx = Math.min(0, Math.max(1 - scale, cx - scale * px));
    const ty = Math.min(
      0,
      pastBottom
        ? cy * STAGE - scale * py
        : Math.max(STAGE - scale, cy * STAGE - scale * py),
    );
    return { scale, x: `${tx * 100}%`, y: `${ty * 100}%` };
  }

  // The whole scene, one run at a time, only while it's on screen.
  useEffect(() => {
    if (!inView || frozen) return;
    const steps: [number, () => void][] = [];
    let t = 0;
    const at = (wait: number, step: () => void) => {
      t += wait;
      steps.push([t, step]);
    };
    const click = () => setClicks((n) => n + 1);

    // The paper, with Wen typing. Ease in on his paragraph.
    at(0, () => {
      setPhase("paper");
      setPointer(null);
      setCamera(FULL);
    });
    at(1200, () => setCamera(cameraOn("[data-focus=intro]", 1.7, 0.5, 0.8)));

    // Pull back to the tabs, and over to Discussions.
    at(6000, () => {
      setPhase("tabs");
      setCamera(
        cameraOn('[data-tab="Discussions"]', 1.35, 0.5, 0.5, 0.42, 0.22),
      );
      const world = worldRef.current;
      if (world) {
        setPointer({
          x: world.offsetWidth * 0.5,
          y: world.offsetHeight * 0.5,
          visible: false,
        });
      }
    });
    at(300, () => setPointer((p) => p && { ...p, visible: true }));
    at(500, () => setPointer(pointAt('[data-tab="Discussions"]', 0.4, 0.6)));
    at(MOVE * 1000 + 400, () => {
      click();
      setPhase("discussion");
    });

    // Read the thread.
    at(800, () =>
      setCamera(
        cameraOn("[data-focus=messages]", 1.3, 0.5, 0.72, 0.42, 0.45, true),
      ),
    );

    // Into the message box, and type.
    at(3500, () => {
      setPointer(pointAt("[data-focus=composer]", 0.3, 0.5));
      setCamera(
        cameraOn("[data-focus=composer]", 1.4, 0.5, 0.5, 0.42, 0.5, true),
      );
    });
    at(MOVE * 1000 + 300, () => {
      click();
      setPhase("focus");
    });
    at(500, () => setPhase("typing"));

    // Send it.
    at(TYPING_MS + 500, () => setPointer(pointAt("[data-focus=send]")));
    at(MOVE * 1000 + 300, () => {
      click();
      setPhase("sent");
    });
    at(700, () =>
      setCamera(
        cameraOn("[data-focus=messages]", 1.3, 0.5, 0.82, 0.42, 0.48, true),
      ),
    );
    at(800, () => {
      setPhase("working");
      setPointer((p) => p && { ...p, visible: false });
    });

    // Comb answers. Read it, then pull back and start again.
    at(3600, () => setPhase("replied"));
    at(6000, () => setCamera(FULL));
    at(3000, () => setRun((n) => n + 1));

    const timers = steps.map(([time, step]) => setTimeout(step, time));
    return () => timers.forEach(clearTimeout);
    // The helpers read refs at call time; the run restarts on these only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, frozen, run]);

  const onPaper = shown === "paper" || shown === "tabs";

  return (
    <div
      ref={rootRef}
      className="relative aspect-[960/560] overflow-hidden bg-surface"
    >
      <motion.div
        initial={false}
        animate={frozen ? FULL : camera}
        transition={{ duration: 1.8, ease: [0.45, 0, 0.2, 1] }}
        style={{ originX: 0, originY: 0 }}
      >
        <MockCanvas width={1440} height={900}>
          <MotionPreference>
            {/* The hero's window without its glass: the card is the glass. */}
            <div
              ref={worldRef}
              className="absolute inset-0 flex bg-fg/4 py-1.5 pr-1.5"
            >
              <IconRail />
              <div className="flex min-w-0 flex-1 flex-col overflow-hidden rad-14 bg-surface">
                <TitleBar scratchpad />
                <Tabs current={onPaper ? "Paper" : "Discussions"} />
                <AnimatePresence mode="wait" initial={false}>
                  {onPaper ? (
                    <motion.div
                      key="paper"
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="min-h-0 flex-1"
                    >
                      <Editor
                        phase="noted"
                        wordCount={ABSTRACT_WORDS.length}
                        wenText={wen.text}
                        slotRef={{ current: null }}
                      />
                    </motion.div>
                  ) : (
                    <Discussion
                      key="discussion"
                      phase={shown}
                      draft={draft.text}
                    />
                  )}
                </AnimatePresence>
              </div>
              <Pointer at={pointer} clicks={clicks} />
            </div>
          </MotionPreference>
        </MockCanvas>
      </motion.div>
    </div>
  );
}

/** The paper's discussion: one thread, newest at the bottom. */
function Discussion({ phase, draft }: { phase: Phase; draft: string }) {
  const sent = phase === "sent" || phase === "working" || phase === "replied";
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="flex min-h-0 flex-1 justify-center"
    >
      {/* No heading: the selected tab already says where you are. */}
      <div className="flex w-[calc(var(--u)*720)] flex-col pt-8 pb-7">
        {/* Newest at the bottom, just above the message box; new messages
            push older ones up and off the top. Others on the left, the
            viewer on the right. */}
        <ul
          data-focus="messages"
          className="flex min-h-0 flex-1 flex-col justify-end gap-7 overflow-hidden"
        >
          {YESTERDAY.map((message, i) => (
            <Message key={`y${i}`} {...message} />
          ))}
          <DateDivider label="Today" />
          {TODAY.map((message, i) => (
            <Message key={`t${i}`} {...message} />
          ))}
          <AnimatePresence>
            {sent && (
              <Message
                key="mine"
                from={people.mildred}
                mine
                time="just now"
                text={MESSAGE}
              />
            )}
            {phase === "working" && <Working key="working" />}
            {phase === "replied" && (
              <Message key="reply" from="comb" time="just now" text={REPLY} />
            )}
          </AnimatePresence>
        </ul>

        <Composer
          draft={draft}
          focused={phase === "focus" || phase === "typing"}
        />
      </div>
    </motion.div>
  );
}

/**
 * Each sender's name is set in the colour of their caret and name pill in
 * the paper, so you can tell who's talking at a glance. The tissue tones are
 * too pale for text on white, so light mode uses a deeper mix of the same
 * hue; dark mode uses them as they are. Comb, the agent, stays ink.
 */
const nameTones: Record<Person["tone"] | "comb", string> = {
  blue: "text-[color-mix(in_oklab,var(--color-tissue-blue),black_28%)] dark:text-tissue-blue",
  teal: "text-[color-mix(in_oklab,var(--color-tissue-teal),black_32%)] dark:text-tissue-teal",
  pink: "text-[color-mix(in_oklab,var(--color-tissue-pink),black_28%)] dark:text-tissue-pink",
  orange:
    "text-[color-mix(in_oklab,var(--color-tissue-orange),black_30%)] dark:text-tissue-orange",
  gloss:
    "text-[color-mix(in_oklab,var(--color-glue-gloss),black_50%)] dark:text-glue-gloss",
  ink: "text-fg",
  comb: "text-fg",
};

/** A person's name as the paper credits it, with title and degree. */
function fullName(person: Person) {
  return (
    AUTHORS.find((author) => author.person === person)?.name ?? person.name
  );
}

// Messages fade and rise in. No layout animation: inside the zooming
// camera it measures mid-zoom and makes the thread jump.
const arrive = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0 },
  transition: { duration: 0.5, ease: [0.2, 0, 0, 1] as const },
};

/**
 * A message on the page itself, no bubble, up to 70% of the column wide.
 * The avatar sits beside the message; the name and time head it. Your own
 * messages mirror to the right.
 */
function Message({
  from,
  mine = false,
  time,
  text,
}: {
  from: Person | "comb";
  mine?: boolean;
  time: string;
  text: string;
}) {
  return (
    <motion.li
      {...arrive}
      className={`flex items-start gap-3 ${
        mine
          ? "max-w-[56%] flex-row-reverse self-end text-right"
          : "max-w-[70%] self-start"
      }`}
    >
      <SenderAvatar from={from} />
      <div className="min-w-0">
        <SenderLine from={from} mine={mine} detail={time} />
        <p className="mt-1 fs-15 leading-[1.6] text-fg/85">{rich(text)}</p>
      </div>
    </motion.li>
  );
}

function SenderAvatar({ from }: { from: Person | "comb" }) {
  return from === "comb" ? <CombAvatar /> : <Avatar person={from} size={32} />;
}

/** The name, in the sender's colour, and a detail such as the time. */
function SenderLine({
  from,
  mine = false,
  detail,
}: {
  from: Person | "comb";
  mine?: boolean;
  detail: string;
}) {
  const comb = from === "comb";
  return (
    <p
      className={`flex items-center gap-2 fs-13 leading-[1.6] ${
        mine ? "flex-row-reverse" : ""
      }`}
    >
      <span className={`font-semibold ${nameTones[comb ? "comb" : from.tone]}`}>
        {comb ? "Comb" : fullName(from)}
      </span>
      {comb && (
        <span className="rounded-full bg-fg/8 px-2 py-0.5 fs-11 leading-none text-fg-muted">
          Agent
        </span>
      )}
      <span className="fs-12 text-fg-subtle italic">{detail}</span>
    </p>
  );
}

/** Comb is working on it: pulsing dots under its name. */
function Working() {
  return (
    <motion.li {...arrive} className="flex items-start gap-3 self-start">
      <CombAvatar />
      <div>
        <SenderLine from="comb" detail="is working" />
        <span className="mt-2.5 flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="size-2 rounded-full bg-fg-subtle"
              animate={{ opacity: [0.25, 1, 0.25], y: [0, -2, 0] }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                delay: i * 0.2,
                ease: "easeInOut",
              }}
            />
          ))}
        </span>
      </div>
    </motion.li>
  );
}

/** A rule across the thread with the day it starts, centred. */
function DateDivider({ label }: { label: string }) {
  return (
    <li className="flex flex-none items-center gap-4 fs-12 text-fg-subtle">
      <span className="h-px flex-1 bg-fg/10" />
      {label}
      <span className="h-px flex-1 bg-fg/10" />
    </li>
  );
}

/**
 * The agent's avatar: the papermache mark inset on a soft disc, at the
 * people's avatar size, like a headshot on its backdrop.
 */
function CombAvatar() {
  return (
    <span className="flex size-8 flex-none items-center justify-center rounded-full bg-fg/7">
      <Image
        src="/papermache-mark.svg"
        alt=""
        width={20}
        height={20}
        className="size-5"
      />
    </span>
  );
}

// People and agents you can mention, and files you can refer to.
const MENTIONS = [
  { label: "Comb", detail: "Agent" },
  { label: "Meshach Ojo", detail: "Co-author" },
  { label: "Wen Li", detail: "Co-author" },
  { label: "Leo Brandt", detail: "Co-author" },
];
const FILES = [
  { label: "bootstrap_ci.py", detail: "Script" },
  { label: "plot_metadata.xlsx", detail: "File" },
  { label: "soil_cores_2026.csv", detail: "File" },
];

function Composer({ draft, focused }: { draft: string; focused: boolean }) {
  // While a mention or a file reference is half typed, list the matches.
  const partial = /(?:^|\s)([@/])(\w*)$/.exec(draft);
  const options = partial
    ? (partial[1] === "@" ? MENTIONS : FILES).filter((option) =>
        option.label.toLowerCase().startsWith(partial[2].toLowerCase()),
      )
    : [];
  return (
    <div className="relative mt-16 flex-none">
      <AnimatePresence>
        {options.length > 0 && (
          <motion.ul
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-full left-12 mb-2 w-[calc(var(--u)*280)] rad-12 border border-fg/10 bg-surface p-1.5 shadow-[0_12px_32px_-12px_rgb(0_0_0/0.25)]"
          >
            {options.map((option, i) => (
              <li
                key={option.label}
                className={`flex items-center justify-between rad-8 px-3 py-2 fs-14 ${
                  i === 0 ? "bg-fg/6 text-fg" : "text-fg-muted"
                }`}
              >
                <span className={partial?.[1] === "/" ? "font-mono fs-13" : ""}>
                  {option.label}
                </span>
                <span className="fs-12 text-fg-subtle">{option.detail}</span>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
      {/* An input, so the one thing on the page with both a fill and a
          border. One line when empty, growing with what's typed. Attach on
          the left; on the right, a microphone until there's text to send. */}
      <div
        data-focus="composer"
        className={`flex items-end gap-1.5 rad-14 border p-1.5 transition-colors ${
          focused ? "border-fg/20 bg-fg/9" : "border-fg/12 bg-fg/7"
        }`}
      >
        <span className="flex size-9 flex-none items-center justify-center rad-10 text-fg-muted">
          <Glyph name="plus" className="size-4.5" />
        </span>
        <p className="min-w-0 flex-1 py-[calc(var(--u)*7)] fs-15 leading-[1.47] text-fg/85">
          {rich(draft)}
          {focused && <TextCaret />}
          {!draft && (
            <span className="text-fg-subtle italic">{PLACEHOLDER}</span>
          )}
        </p>
        <span
          data-focus="send"
          className={`flex size-9 flex-none items-center justify-center rad-10 transition-colors ${
            draft ? "bg-fg text-page" : "text-fg-muted"
          }`}
        >
          <Glyph name={draft ? "arrowUp" : "mic"} className="size-4.5" />
        </span>
      </div>
    </div>
  );
}

function TextCaret() {
  return (
    <span className="mr-px inline-block h-[1.1em] w-[calc(var(--u)*2)] translate-y-[0.2em] animate-pulse bg-tissue-blue" />
  );
}

/** Text with mentions and file references picked out. */
function rich(text: string) {
  return text.split(/(@Comb|@Meshach Ojo|\/[a-z_]+\.py)/).map((part, i) => {
    if (i % 2 === 0) return part;
    if (part.startsWith("/")) {
      return (
        <span key={i} className="rad-4 bg-fg/6 px-1 font-mono fs-13 text-fg">
          {part}
        </span>
      );
    }
    // A mention is the person's name in their colour, a weight up.
    return (
      <span
        key={i}
        className={`font-semibold ${
          nameTones[part === "@Comb" ? "comb" : people.meshach.tone]
        }`}
      >
        {part}
      </span>
    );
  });
}
