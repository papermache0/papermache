import type { RefObject } from "react";
import type { Point } from "./app-window";

/*
 * The camera and pointer maths shared by the feature cards' scenes. Each
 * scene draws the app at 1440 by 900 (its "world") inside a card stage of
 * 960 by 560, and moves a camera over it by scale and offset.
 */

export type Camera = { scale: number; x: string; y: string };
export const FULL: Camera = { scale: 1, x: "0%", y: "0%" };

/** The stage's height over the app's: 560/960 over 900/1440. */
export const STAGE = 560 / 960 / (900 / 1440);

/** Helpers that find things in a scene's world and aim at them. */
export function stage(worldRef: RefObject<HTMLElement | null>) {
  /** An element in the app, by a selector such as a data attribute. */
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

  /** A pointer position on an element, at (fx, fy) of its box. */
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
   * `pastRight` lets it run past the right edge, so things at the right of
   * the app can sit in the part of the stage a narrow card shows.
   */
  function cameraOn(
    selector: string,
    scale: number,
    fx = 0.5,
    fy = 0.5,
    cx = 0.42,
    cy = 0.4,
    pastBottom = false,
    pastRight = false,
  ): Camera {
    const world = worldRef.current;
    const el = find(selector);
    if (!world || !el) return FULL;
    const { x, y } = offsetIn(el);
    const px = (x + el.offsetWidth * fx) / world.offsetWidth;
    const py = (y + el.offsetHeight * fy) / world.offsetHeight;
    const tx = Math.min(
      0,
      pastRight ? cx - scale * px : Math.max(1 - scale, cx - scale * px),
    );
    const ty = Math.min(
      0,
      pastBottom
        ? cy * STAGE - scale * py
        : Math.max(STAGE - scale, cy * STAGE - scale * py),
    );
    return { scale, x: `${tx * 100}%`, y: `${ty * 100}%` };
  }

  return { find, pointAt, cameraOn };
}
