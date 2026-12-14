"use client";

import { useRef } from "react";
import { WAITLIST_DIALOG_ID } from "./open-waitlist-button";
import { WaitlistForm } from "./waitlist-form";

/**
 * The waitlist form, in a modal dialog. The native <dialog> traps focus,
 * closes on Escape, and returns focus to the button that opened it. A
 * click on the backdrop closes it too.
 */
export function WaitlistDialog() {
  const ref = useRef<HTMLDialogElement>(null);

  return (
    <dialog
      ref={ref}
      id={WAITLIST_DIALOG_ID}
      aria-labelledby="waitlist-heading"
      aria-describedby="waitlist-description"
      onClick={(event) => {
        // The dialog box fills its own padding, so only a click on the
        // backdrop has the dialog itself as its target.
        if (event.target === ref.current) ref.current.close();
      }}
      className="waitlist-dialog m-auto w-[calc(100%-32px)] max-w-[480px] rounded-[20px] border border-line bg-surface p-0 text-fg shadow-window"
    >
      <div className="relative px-6 pt-10 pb-8 sm:px-10 sm:pt-12 sm:pb-10">
        <button
          type="button"
          aria-label="Close"
          onClick={() => ref.current?.close()}
          className="absolute top-3 right-3 flex size-11 items-center justify-center rounded-full text-fg-muted transition-colors hover:bg-subtle hover:text-fg"
        >
          <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4" fill="none">
            <path d="M3.5 3.5l9 9m0-9l-9 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>

        <h2 id="waitlist-heading" className="text-[28px] leading-[1.1] font-medium tracking-[-0.025em]">
          Get early access
        </h2>
        <p id="waitlist-description" className="mt-3 text-[15px] leading-[1.55] text-fg-muted">
          Join the waitlist, and we&apos;ll email you when papermache opens.
        </p>
        <div className="mt-8">
          <WaitlistForm />
        </div>
      </div>
    </dialog>
  );
}
