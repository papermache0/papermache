"use client";

import { useRef } from "react";
import { WAITLIST_DIALOG_ID } from "./open-waitlist-button";
import {
  WAITLIST_DESCRIPTION_ID,
  WAITLIST_HEADING_ID,
  WaitlistForm,
} from "./waitlist-form";

/**
 * The waitlist form, in a modal dialog. The native <dialog> traps focus,
 * closes on Escape, and returns focus to the button that opened it. A
 * click on the backdrop closes it too.
 *
 * It looks like one of the product's own dialogs, held in the glass rim
 * the page gives its mockups, with their glow behind it.
 */
export function WaitlistDialog() {
  const ref = useRef<HTMLDialogElement>(null);

  return (
    <dialog
      ref={ref}
      id={WAITLIST_DIALOG_ID}
      aria-labelledby={WAITLIST_HEADING_ID}
      aria-describedby={WAITLIST_DESCRIPTION_ID}
      onClick={(event) => {
        // The rim fills the dialog, so only a click on the backdrop has
        // the dialog itself as its target.
        if (event.target === ref.current) ref.current.close();
      }}
      className="waitlist-dialog isolate m-auto w-[calc(100%-32px)] max-w-[432px] overflow-visible bg-transparent p-0 text-fg"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-[14%] -inset-y-[10%] -z-10"
      >
        <div className="absolute top-0 left-0 h-[80%] w-[60%] rounded-full bg-tissue-blue opacity-60 blur-[70px] dark:opacity-30" />
        <div className="absolute right-0 bottom-0 h-[80%] w-[58%] rounded-full bg-tissue-teal opacity-55 blur-[70px] dark:opacity-25" />
      </div>
      <div className="rounded-[20px] border border-[rgb(255_255_255/0.7)] bg-[rgb(255_255_255/0.35)] p-[3px] shadow-[inset_0_1px_0_rgb(255_255_255/0.6),0_32px_80px_-24px_rgb(0_0_0/0.35)] backdrop-blur-2xl backdrop-saturate-150 dark:border-[rgb(255_255_255/0.12)] dark:bg-[rgb(255_255_255/0.05)] dark:shadow-[inset_0_1px_0_rgb(255_255_255/0.08),0_32px_80px_-24px_rgb(0_0_0/0.9)]">
        {/* Scrolls inside the rim when the screen is too short for it. */}
        <div className="max-h-[calc(100dvh-40px)] overflow-y-auto rounded-[16px] bg-surface p-6">
          <WaitlistForm onClose={() => ref.current?.close()} />
        </div>
      </div>
    </dialog>
  );
}
