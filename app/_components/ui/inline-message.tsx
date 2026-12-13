import type { ReactNode } from "react";
import { AccentDot } from "./accent-dot";

type InlineMessageProps = {
  tone: "success" | "error";
  children: ReactNode;
  id?: string;
};

/**
 * A flat, in-page status message: White, a hairline border, and a status
 * dot. Success is announced politely (status); errors interrupt (alert).
 */
export function InlineMessage({ tone, children, id }: InlineMessageProps) {
  return (
    <div
      id={id}
      role={tone === "error" ? "alert" : "status"}
      className="flex items-center gap-3 rounded-md border border-line bg-white px-5 py-4"
    >
      <AccentDot tone={tone === "error" ? "error" : "data"} />
      <p className="body">{children}</p>
    </div>
  );
}
