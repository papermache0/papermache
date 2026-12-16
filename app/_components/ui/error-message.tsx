import type { ReactNode } from "react";
import { Icon } from "../mock/lucide";

/**
 * Says what went wrong, in the product's callout style. Announced at once
 * (alert).
 */
export function ErrorMessage({ children }: { children: ReactNode }) {
  return (
    <p
      role="alert"
      className="flex items-start gap-2 rounded-[10px] bg-tissue-orange/20 px-3.5 py-2.5 text-[13px] leading-[1.5] text-(--warning) dark:bg-tissue-orange/12 dark:text-tissue-orange"
    >
      <Icon name="alert" className="mt-0.5 size-4 flex-none" />
      {children}
    </p>
  );
}
