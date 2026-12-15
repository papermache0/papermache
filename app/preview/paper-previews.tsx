"use client";

import { useRef } from "react";
import { AppWorld, Frame } from "../_components/mock/app-world";
import {
  ABSTRACT_WORDS,
  Editor,
  IDEA_TYPING,
  Scratchpad,
  Tabs,
  TitleBar,
  WEN_TYPING,
} from "../_components/mock/app-window";
import { IconRail } from "../_components/mock/icon-rail";
import { Discussion } from "../_components/mock/write-scene";

// TEMPORARY: the Paper and Discussions tabs as stills, each on the last
// frame of its scene.

/** The draft, written up, with the scratchpad open beside it. */
export function PaperPreview() {
  const slotRef = useRef<HTMLDivElement>(null);
  const todoRef = useRef<HTMLSpanElement>(null);
  const ideasRef = useRef<HTMLUListElement>(null);
  return (
    <Frame>
      <div className="absolute inset-0 flex bg-fg/4 py-1.5 pr-1.5">
        <IconRail />
        <div className="flex min-w-0 flex-1 overflow-hidden rad-14 bg-surface">
          <div className="flex min-w-0 flex-1 flex-col">
            <TitleBar />
            <Tabs />
            <Editor
              phase="noted"
              wordCount={ABSTRACT_WORDS.length}
              wenText={WEN_TYPING.at(-1)?.text ?? ""}
              slotRef={slotRef}
            />
          </div>
          <Scratchpad
            abstractDone
            todoRef={todoRef}
            idea={{ text: IDEA_TYPING.at(-1)?.text ?? "", typing: false }}
            fading={false}
            ideasRef={ideasRef}
          />
        </div>
      </div>
    </Frame>
  );
}

/** The thread, with Comb's answer in. */
export function DiscussionPreview() {
  return (
    <Frame>
      <AppWorld tab="Discussions">
        <Discussion phase="replied" draft="" />
      </AppWorld>
    </Frame>
  );
}
