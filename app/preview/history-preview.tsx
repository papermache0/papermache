"use client";

import { useState } from "react";
import { History, HISTORY } from "../_components/mock/history";

// TEMPORARY: the History tab with working controls, for design review.
export function HistoryPreview() {
  const [state, setState] = useState(HISTORY);
  return (
    <History
      state={state}
      onChange={(patch) => setState((now) => ({ ...now, ...patch }))}
    />
  );
}
