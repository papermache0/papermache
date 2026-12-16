"use client";

import { motion, useInView } from "motion/react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { MOVE, type Point, Pointer } from "./app-window";
import { MotionPreference } from "./motion-preference";
import { MockCanvas } from "./primitives";
import {
  acknowledge,
  PUBLISHING,
  type PublishingState,
  PublishingWorld,
} from "./publishing";
import { type Camera, FULL, stage } from "./stage";
import { useReducedMotion } from "./use-reduced-motion";

/*
 * The "Publish and archive on your terms" card: the paper's publishing
 * settings, close up, with a camera that glides after the viewer's pointer.
 *
 * On a loop while it's on screen: the viewer takes Comb off the byline,
 * which settles arXiv's objection beside it; makes the paper public, which
 * opens the archives; sends it to both; then opens the API's code.
 * Visitors who prefer reduced motion see the settings before any of it.
 */

// Both columns, so each choice on the left shows what it changes on the
// right.
const BOTH = [
  "[data-focus=columns]",
  1.2,
  0.5,
  0,
  0.435,
  0.1,
  false,
  true,
] as const;
// The publish status, clear of the card's fade.
const STATUS = ["[data-focus=status]", 1.6, 0.5, 1, 0.435, 0.7, true] as const;
// The archives, close enough that the left column is out of the shot.
const COPIES = [
  "[data-focus=copies]",
  1.95,
  0.5,
  0,
  0.44,
  0.05,
  false,
  true,
] as const;
// The API, with room for its code below it.
const CODE = ["[data-press=code]", 1.95, 1, 0, 0.69, 0.16, true, true] as const;

export function PublishingScene({ code }: { code: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const inView = useInView(rootRef, { amount: 0.4 });

  const [loop, setLoop] = useState(0);
  const [settings, setSettings] = useState<PublishingState>(PUBLISHING);
  const [camera, setCamera] = useState<Camera>(FULL);
  const [pointer, setPointer] = useState<Point | null>(null);
  const [clicks, setClicks] = useState(0);

  // Reduced motion: both columns, framed and still.
  useEffect(() => {
    if (!reduceMotion) return;
    setCamera(stage(worldRef).cameraOn(...BOTH));
  }, [reduceMotion]);

  // The whole scene, one loop at a time, only while it's on screen.
  useEffect(() => {
    if (!inView || reduceMotion) return;
    const { pointAt, cameraOn } = stage(worldRef);
    const steps: [number, () => void][] = [];
    let t = 0;
    const at = (wait: number, step: () => void) => {
      t += wait;
      steps.push([t, step]);
    };
    const change = (patch: Partial<PublishingState>) =>
      setSettings((now) => ({ ...now, ...patch }));
    const move = MOVE * 1000;
    /** Goes to something and clicks it. */
    const press = (
      wait: number,
      selector: string,
      fx: number,
      patch: Partial<PublishingState>,
    ) => {
      at(wait, () => setPointer(pointAt(selector, fx, 0.6)));
      at(move + 250, () => {
        setClicks((n) => n + 1);
        change(patch);
      });
    };

    // The settings, then in on both columns.
    at(0, () => {
      setSettings(PUBLISHING);
      setPointer(null);
      setCamera(FULL);
    });
    at(1200, () => setCamera(cameraOn(...BOTH)));

    // Comb comes off the byline, and arXiv has nothing left to object to.
    at(2200, () => {
      const from = pointAt("[data-focus=byline]", 1.1, 0.9);
      setPointer(from && { ...from, visible: false });
    });
    at(300, () => setPointer((p) => p && { ...p, visible: true }));
    press(
      500,
      "[data-tick=comb]",
      0.05,
      acknowledge(PUBLISHING.order, [...PUBLISHING.thanked, "comb"]),
    );

    // Off its name, so it can be seen where it lands.
    at(350, () => setPointer(pointAt("[data-focus=byline]", 0.82, 0.8)));

    // The paper goes public, and the archives open.
    at(2000, () => setCamera(cameraOn(...STATUS)));
    press(300, "[data-option=public]", 0.025, { status: "public" });

    // To the archives, one after the other.
    at(1700, () => setCamera(cameraOn(...COPIES)));
    press(300, "[data-send=arxiv]", 0.5, { arxiv: "sending" });
    at(1300, () => change({ arxiv: "sent" }));
    press(300, "[data-send=zenodo]", 0.5, { zenodo: "sending" });
    at(1500, () => change({ zenodo: "sent" }));

    // And to a site of the lab's own.
    at(1800, () => setCamera(cameraOn(...CODE)));
    press(300, "[data-press=code]", 0.5, { code: true });
    // Out of the way, so the code can be read.
    at(800, () => setPointer(pointAt("[data-focus=copies]", 1.06, 0.9)));
    at(4200, () => setPointer((p) => p && { ...p, visible: false }));

    // Pull back, and start again.
    at(400, () => setCamera(FULL));
    at(2600, () => setLoop((n) => n + 1));

    const timers = steps.map(([time, step]) => setTimeout(step, time));
    return () => timers.forEach(clearTimeout);
  }, [inView, reduceMotion, loop]);

  return (
    <div
      ref={rootRef}
      // A drawing: the visitor's own pointer mustn't drag the authors about.
      className="pointer-events-none relative aspect-[960/560] overflow-hidden bg-surface"
    >
      <motion.div
        initial={false}
        animate={camera}
        transition={{ duration: 1.8, ease: [0.45, 0, 0.2, 1] }}
        style={{ originX: 0, originY: 0 }}
      >
        <MockCanvas width={1440} height={900}>
          <MotionPreference>
            <PublishingWorld
              worldRef={worldRef}
              state={reduceMotion ? PUBLISHING : settings}
              code={code}
              overlay={<Pointer at={pointer} clicks={clicks} />}
            />
          </MotionPreference>
        </MockCanvas>
      </motion.div>
    </div>
  );
}
