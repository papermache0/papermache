"use client";

import type { ReactNode } from "react";
import { Button, type ButtonSize, type ButtonVariant } from "../ui/button";

/** id of the one waitlist dialog on the page. */
export const WAITLIST_DIALOG_ID = "waitlist-dialog";

type OpenWaitlistButtonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children?: ReactNode;
};

/** Opens the waitlist dialog. Every call to action on the page uses this. */
export function OpenWaitlistButton({
  variant,
  size,
  className,
  children = "Join the waitlist",
}: OpenWaitlistButtonProps) {
  return (
    <Button
      variant={variant}
      size={size}
      className={className}
      aria-haspopup="dialog"
      aria-controls={WAITLIST_DIALOG_ID}
      onClick={() => {
        const dialog = document.getElementById(WAITLIST_DIALOG_ID);
        if (!(dialog instanceof HTMLDialogElement)) return;
        dialog.showModal();
        // Left alone, focus lands on the close button. Once they've joined
        // there's no field, and that's the right place for it.
        dialog.querySelector<HTMLInputElement>("input[type=email]")?.focus();
      }}
    >
      {children}
    </Button>
  );
}
