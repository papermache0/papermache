import type { ReactNode } from "react";
import { Avatar, MockCanvas, people, WindowControls } from "./primitives";

/*
 * The credit section's illustration: a 960 x 600 stage (16:10) with one
 * window on it. The window runs off the bottom-right edge, so it reads as
 * part of a larger screen.
 */

function Stage({ children }: { children: ReactNode }) {
  return (
    <MockCanvas width={960} height={600}>
      <div className="absolute inset-0 overflow-hidden rad-16 bg-subtle">
        <div className="absolute top-14 left-14 h-[calc(var(--u)*640)] w-[calc(var(--u)*904)] overflow-hidden rad-12 border border-line bg-surface shadow-window">
          {children}
        </div>
      </div>
    </MockCanvas>
  );
}

function Bar({ children }: { children?: ReactNode }) {
  return (
    <div className="flex h-12 items-center gap-5 border-b border-line px-5 fs-14 text-fg-muted">
      <WindowControls />
      {children}
    </div>
  );
}

/* Every contributor, on the record ---------------------------------------- */

type Share = {
  writing: number;
  data: number;
  analysis: number;
  review: number;
};

export function LedgerScene() {
  const rows: {
    person: (typeof people)[keyof typeof people];
    share: Share;
    detail: string;
  }[] = [
    {
      person: people.mildred,
      share: { writing: 58, data: 4, analysis: 6, review: 10 },
      detail: "Wrote Introduction, Results",
    },
    {
      person: people.meshach,
      share: { writing: 14, data: 46, analysis: 8, review: 6 },
      detail: "Collected and cleaned field data",
    },
    {
      person: people.wen,
      share: { writing: 6, data: 8, analysis: 52, review: 4 },
      detail: "Ran 38 analyses",
    },
    {
      person: people.leo,
      share: { writing: 18, data: 22, analysis: 4, review: 12 },
      detail: "Added 11 datasets",
    },
    {
      person: people.nia,
      share: { writing: 8, data: 0, analysis: 2, review: 40 },
      detail: "Reviewed Methods",
    },
  ];
  const kinds = [
    { key: "writing", label: "Writing", className: "bg-tissue-blue" },
    { key: "data", label: "Data", className: "bg-tissue-teal" },
    { key: "analysis", label: "Analysis", className: "bg-fg" },
    { key: "review", label: "Review", className: "bg-glue-gloss" },
  ] as const;
  return (
    <Stage>
      <Bar>
        <span className="text-fg">Contributors</span>
        <span>History</span>
      </Bar>
      <div className="px-8 pt-8">
        <div className="flex items-center gap-6 fs-13 text-fg-muted">
          {kinds.map((kind) => (
            <span key={kind.key} className="flex items-center gap-2">
              <span className={`size-2.5 rad-2 ${kind.className}`} />
              {kind.label}
            </span>
          ))}
        </div>
        <ul className="mt-6 flex flex-col">
          {rows.map((row) => (
            <li
              key={row.person.name}
              className="grid grid-cols-[calc(var(--u)*240)_1fr] items-center gap-6 border-t border-line py-4"
            >
              <span className="flex items-center gap-3">
                <Avatar person={row.person} size={30} />
                <span className="flex flex-col">
                  <span className="fs-15 text-fg">{row.person.name}</span>
                  <span className="fs-13 text-fg-muted">{row.detail}</span>
                </span>
              </span>
              <span className="flex h-2.5 gap-0.5">
                {kinds.map((kind) =>
                  row.share[kind.key] > 0 ? (
                    <span
                      key={kind.key}
                      className={`h-full rad-2 ${kind.className}`}
                      style={{ width: `${row.share[kind.key]}%` }}
                    />
                  ) : null,
                )}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Stage>
  );
}
