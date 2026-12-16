"use client";

import { AnimatePresence, motion } from "motion/react";
import { LOG } from "./history-log";
import { Icon } from "./lucide";

/*
 * What the authors want in their download. The paper comes in every format
 * rather than making them pick one, and it all arrives as a single ZIP.
 */

export const CONTENTS = [
  { name: "Paper", note: "PDF, DOCX and Markdown" },
  { name: "References", note: "42 sources, as BibTeX" },
  { name: "Data", note: "5 tables, as CSV" },
  { name: "Scripts", note: "4 Python files" },
  { name: "Artefacts", note: "5 plots and results" },
  { name: "Discussions", note: "438 messages" },
  {
    name: "History",
    note: `${LOG.length.toLocaleString("en-US")} activities`,
  },
] as const;
export type Content = (typeof CONTENTS)[number]["name"];

export function ExportDialog({
  open,
  contents,
  onChange,
  onClose,
}: {
  open: boolean;
  contents: Content[];
  onChange?: (contents: Content[]) => void;
  onClose?: () => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="export"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          onClick={onClose}
          className="absolute inset-0 z-20 flex items-center justify-center bg-[rgb(0_0_0/0.28)] dark:bg-[rgb(0_0_0/0.6)]"
        >
          <motion.div
            data-focus="export"
            initial={{ scale: 0.97, y: 6 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-[calc(var(--u)*420)] rad-16 border border-fg/8 bg-surface p-6 shadow-[0_32px_80px_-24px_rgb(0_0_0/0.45)]"
          >
            <p className="fs-18 font-medium text-fg">Download a copy</p>
            <p className="fs-14 leading-[1.6] text-fg-muted">
              Choose what goes in the ZIP file.
            </p>
            <ul className="mt-5 flex flex-col">
              {CONTENTS.map(({ name, note }) => {
                const ticked = contents.includes(name);
                return (
                  <li
                    key={name}
                    data-content={name}
                    onClick={() =>
                      onChange?.(
                        ticked
                          ? contents.filter((other) => other !== name)
                          : [...contents, name],
                      )
                    }
                    className="flex h-10 items-center gap-3 fs-14"
                  >
                    <Tick on={ticked} />
                    <span className="flex-1 text-fg">{name}</span>
                    <span className="fs-13 text-fg-muted">{note}</span>
                  </li>
                );
              })}
            </ul>
            <div className="mt-5 flex justify-end gap-2 fs-13">
              <span
                data-press="cancel"
                onClick={onClose}
                className="rad-8 bg-fg/5 px-3.5 py-2 text-fg"
              >
                Cancel
              </span>
              <span
                data-press="download"
                onClick={() => contents.length > 0 && onClose?.()}
                className={`flex items-center gap-2 rad-8 bg-fg px-3.5 py-2 text-page ${
                  contents.length > 0 ? "" : "opacity-40"
                }`}
              >
                <Icon name="download" className="size-3.5" />
                Download
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** A checkbox. */
export function Tick({ on }: { on: boolean }) {
  return (
    <span
      className={`flex size-4.5 flex-none items-center justify-center rad-5 border-[length:calc(var(--u)*1.5)] ${
        on ? "border-fg bg-fg text-page" : "border-fg/25"
      }`}
    >
      {on && <Icon name="check" className="size-3" />}
    </span>
  );
}
