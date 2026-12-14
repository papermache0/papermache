import type { ReactNode } from "react";
import { AccentDot } from "./accent-dot";

type InlineMessageProps = {
  tone: "success" | "error";
  children: ReactNode;
  id?: string;
};

/**
 * A flat status message: a sunken panel, a hairline border, and a status
 * dot. Success is announced politely (status); errors interrupt (alert).
 */
export function InlineMessage({ tone, children, id }: InlineMessageProps) {
  return (
    <div
      id={id}
      role={tone === "error" ? "alert" : "status"}
      className="flex items-start gap-3 rounded-[12px] border border-line bg-sunken px-5 py-4"
    >
      <span className="mt-[9px] flex">
        <AccentDot tone={tone === "error" ? "error" : "data"} />
      </span>
      <p className="text-[15px] leading-[1.6]">{children}</p>
    </div>
  );
}
