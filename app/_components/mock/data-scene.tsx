"use client";

import { motion, useInView } from "motion/react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { MOVE, type Point, Pointer } from "./app-window";
import { DataRoomWorld, type RunState, type Section } from "./data-room";
import { MotionPreference } from "./motion-preference";
import { MockCanvas } from "./primitives";
import { type Camera, FULL, stage } from "./stage";
import { useReducedMotion } from "./use-reduced-motion";

/*
 * The "Store and process research data" card: the paper's data room,
 * close up, with a camera that glides after the viewer's pointer.
 *
 * On a loop while it's on screen: the room opens on a table; the viewer
 * opens Scripts and reads the script; switches the run to a larger
 * machine and runs it; then opens Artefacts, where the plot it made is.
 * Visitors who prefer reduced motion see the plot.
 *
 * The script's code block renders on the server, so it comes in as `code`.
 */

// The plot, centred in the part of the stage the card shows.
const FIGURE = "[data-focus=figure]";
const FIGURE_SHOT = [1.05, 0.5, 0.45, 0.3, 0.45, false, true] as const;

export function DataScene({ code }: { code: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const inView = useInView(rootRef, { amount: 0.4 });

  const [loop, setLoop] = useState(0);
  const [section, setSection] = useState<Section>("Database");
  const [machine, setMachine] = useState("Standard");
  const [menuOpen, setMenuOpen] = useState(false);
  const [run, setRun] = useState<RunState>("idle");
  const [camera, setCamera] = useState<Camera>(FULL);
  const [pointer, setPointer] = useState<Point | null>(null);
  const [clicks, setClicks] = useState(0);

  const frozen = reduceMotion;

  // Visitors who prefer reduced motion see the plot, framed.
  useEffect(() => {
    if (!frozen) return;
    const { cameraOn } = stage(worldRef);
    setCamera(cameraOn(FIGURE, ...FIGURE_SHOT));
  }, [frozen]);

  // The whole scene, one loop at a time, only while it's on screen.
  useEffect(() => {
    if (!inView || frozen) return;
    const { pointAt, cameraOn } = stage(worldRef);
    const steps: [number, () => void][] = [];
    let t = 0;
    const at = (wait: number, step: () => void) => {
      t += wait;
      steps.push([t, step]);
    };
    const click = () => setClicks((n) => n + 1);
    const move = MOVE * 1000;

    // The table. Ease in on its first rows.
    at(0, () => {
      setSection("Database");
      setMachine("Standard");
      setMenuOpen(false);
      setRun("idle");
      setPointer(null);
      setCamera(FULL);
    });
    at(1200, () => setCamera(cameraOn("[data-focus=table]", 1.35, 0.25, 0.2)));

    // Down to the section bar, and into Scripts.
    at(4000, () => {
      setCamera(
        cameraOn('[data-section="Scripts"]', 1.3, 0.5, 0.5, 0.42, 0.78, true),
      );
      const world = worldRef.current;
      if (world) {
        setPointer({
          x: world.offsetWidth * 0.5,
          y: world.offsetHeight * 0.6,
          visible: false,
        });
      }
    });
    at(300, () => setPointer((p) => p && { ...p, visible: true }));
    at(500, () => setPointer(pointAt('[data-section="Scripts"]', 0.4, 0.6)));
    at(move + 400, () => {
      click();
      setSection("Scripts");
    });

    // Read the script.
    at(900, () =>
      setCamera(cameraOn("[data-focus=code]", 1.3, 0.3, 0.1, 0.42, 0.4)),
    );

    // Switch this run to a larger machine.
    at(3200, () => {
      setCamera(
        cameraOn(
          "[data-focus=machine]",
          1.4,
          0.5,
          0.5,
          0.42,
          0.22,
          false,
          true,
        ),
      );
      setPointer(pointAt("[data-focus=machine]", 0.4, 0.6));
    });
    at(move + 300, () => {
      click();
      setMenuOpen(true);
    });
    at(700, () => setPointer(pointAt('[data-machine="Large"]', 0.3, 0.5)));
    at(move + 300, () => {
      click();
      setMachine("Large");
      setMenuOpen(false);
    });

    // Run it.
    at(600, () => setPointer(pointAt("[data-focus=run]", 0.4, 0.6)));
    at(move + 300, () => {
      click();
      setRun("running");
    });
    at(3200, () => setRun("done"));

    // Over to Artefacts, where the plot it made is.
    at(1400, () => {
      setCamera(
        cameraOn('[data-section="Artefacts"]', 1.3, 0.5, 0.5, 0.42, 0.78, true),
      );
      setPointer(pointAt('[data-section="Artefacts"]', 0.4, 0.6));
    });
    at(move + 400, () => {
      click();
      setSection("Artefacts");
    });
    at(900, () => {
      setCamera(cameraOn(FIGURE, ...FIGURE_SHOT));
      setPointer((p) => p && { ...p, visible: false });
    });

    // Take it in, pull back, and start again.
    at(5000, () => setCamera(FULL));
    at(3000, () => setLoop((n) => n + 1));

    const timers = steps.map(([time, step]) => setTimeout(step, time));
    return () => timers.forEach(clearTimeout);
  }, [inView, frozen, loop]);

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
            <DataRoomWorld
              worldRef={worldRef}
              section={frozen ? "Artefacts" : section}
              code={code}
              machine={machine}
              menuOpen={menuOpen}
              run={run}
              overlay={<Pointer at={pointer} clicks={clicks} />}
            />
          </MotionPreference>
        </MockCanvas>
      </motion.div>
    </div>
  );
}
