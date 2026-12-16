"use client";

import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { MOVE, type Point, Pointer } from "./app-window";
import { HISTORY, type HistoryState, HistoryWorld } from "./history";
import type { ContributorId } from "./history-data";
import { MotionPreference } from "./motion-preference";
import { MockCanvas } from "./primitives";
import { type Camera, FULL, stage } from "./stage";
import { useReducedMotion } from "./use-reduced-motion";

/*
 * The "See who did what, and when" card: the paper's history, close up,
 * with a camera that glides after the viewer's pointer.
 *
 * On a loop while it's on screen: the log, read from the top; the viewer
 * searches for two contributors and picks a domain, to see just the data
 * work they did; then goes over to the contributors and points at two of their bars to see the numbers.
 * Visitors who prefer reduced motion see the log.
 */

// The log from its left edge, as close as its lines still fit the narrow
// card.
const LOG_SHOT = [1.45, 0, 0, 0.045, 0.12] as const;

export function HistoryScene() {
  const rootRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const inView = useInView(rootRef, { amount: 0.4 });

  const [loop, setLoop] = useState(0);
  const [history, setHistory] = useState<HistoryState>(HISTORY);
  const [camera, setCamera] = useState<Camera>(FULL);
  const [pointer, setPointer] = useState<Point | null>(null);
  const [clicks, setClicks] = useState(0);

  // Reduced motion: the whole log, framed and still.
  useEffect(() => {
    if (!reduceMotion) return;
    const { cameraOn } = stage(worldRef);
    setCamera(cameraOn("[data-focus=activity]", ...LOG_SHOT));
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
    const change = (patch: Partial<HistoryState>) =>
      setHistory((now) => ({ ...now, ...patch }));
    const click = () => setClicks((n) => n + 1);
    const move = MOVE * 1000;

    // The log, from the top.
    at(0, () => {
      setHistory(HISTORY);
      setPointer(null);
      setCamera(FULL);
    });
    at(1200, () => setCamera(cameraOn("[data-focus=activity]", ...LOG_SHOT)));

    // Up to the filter.
    at(4000, () => {
      // The whole column, as the filters open right across it.
      setCamera(cameraOn("[data-focus=activity]", 1.23, 0.5, 0, 0.305, 0.12));
      const world = worldRef.current;
      if (world) {
        setPointer({
          x: world.offsetWidth * 0.4,
          y: world.offsetHeight * 0.5,
          visible: false,
        });
      }
    });
    at(300, () => setPointer((p) => p && { ...p, visible: true }));
    at(400, () => setPointer(pointAt("[data-focus=filter]", 0.5, 0.6)));
    at(move + 300, () => {
      click();
      change({ filtering: true });
    });
    // Two people, found by typing the start of their names.
    at(700, () => setPointer(pointAt("[data-focus=search]", 0.5, 0.6)));
    at(move + 200, () => {
      click();
      change({ searching: true });
    });
    const find = (name: string, id: ContributorId, who: ContributorId[]) => {
      at(400, () => {});
      for (let i = 1; i <= name.length; i++) {
        at(130, () => change({ query: name.slice(0, i) }));
      }
      at(400, () => setPointer(pointAt(`[data-option=${id}]`, 0.5, 0.6)));
      at(move, () => {
        click();
        change({ who, query: "" });
      });
    };
    find("com", "comb", ["comb"]);
    find("mesh", "meshach", ["comb", "meshach"]);
    // Their work on the data only.
    at(500, () => {
      change({ searching: false });
      setPointer(pointAt("[data-option=Data]", 0.5, 0.6));
    });
    at(move + 200, () => {
      click();
      change({ domains: ["Data"] });
    });
    at(700, () => setPointer(pointAt("[data-focus=filter]", 0.5, 0.6)));
    at(move + 200, () => {
      click();
      change({ filtering: false });
    });
    at(400, () => {
      setCamera(cameraOn("[data-focus=activity]", ...LOG_SHOT));
      // Out of the way, so the list can be read.
      setPointer(pointAt("[data-focus=activity]", 0.8, 0.6));
    });

    // Over to the contributors. Each bar says what's in it.
    at(4200, () => {
      setCamera(
        cameraOn(
          "[data-focus=contributors]",
          1.65,
          0.5,
          0,
          0.31,
          0.1,
          false,
          true,
        ),
      );
      setPointer(pointAt("[data-bars=mildred]", 0.74, 0.8));
    });
    at(move, () => change({ hover: "mildred" }));
    at(3200, () => {
      change({ hover: undefined });
      setPointer(pointAt("[data-bars=meshach]", 0.74, 0.8));
    });
    at(move, () => change({ hover: "meshach" }));
    at(3200, () => {
      change({ hover: undefined });
      setPointer((p) => p && { ...p, visible: false });
    });

    // Pull back, and start again.
    at(400, () => setCamera(FULL));
    at(2600, () => setLoop((n) => n + 1));

    const timers = steps.map(([time, step]) => setTimeout(step, time));
    return () => timers.forEach(clearTimeout);
  }, [inView, reduceMotion, loop]);

  return (
    <div
      ref={rootRef}
      className="relative aspect-[960/560] overflow-hidden bg-surface"
    >
      <motion.div
        initial={false}
        animate={camera}
        transition={{ duration: 1.8, ease: [0.45, 0, 0.2, 1] }}
        style={{ originX: 0, originY: 0 }}
      >
        <MockCanvas width={1440} height={900}>
          <MotionPreference>
            <HistoryWorld
              worldRef={worldRef}
              state={reduceMotion ? HISTORY : history}
              overlay={<Pointer at={pointer} clicks={clicks} />}
            />
          </MotionPreference>
        </MockCanvas>
      </motion.div>
    </div>
  );
}
