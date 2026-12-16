"use client";

import { type ReactNode, useState } from "react";
import { Publishing, PUBLISHING } from "../_components/mock/publishing";

/** The publishing settings with working controls. */
export function PublishingPreview({ code }: { code: ReactNode }) {
  const [state, setState] = useState(PUBLISHING);
  return (
    <Publishing
      code={code}
      state={state}
      onChange={(patch) => setState((now) => ({ ...now, ...patch }))}
      onSend={(archive) => {
        setState((now) => ({ ...now, [archive]: "sending" }));
        setTimeout(
          () => setState((now) => ({ ...now, [archive]: "sent" })),
          1600,
        );
      }}
    />
  );
}
