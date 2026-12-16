"use client";

import {
  ABSTRACT_WORDS,
  Editor,
  IDEA_TYPING,
  Scratchpad,
  Tabs,
  TitleBar,
  WEN_TYPING,
} from "./app-window";
import { Frame } from "./app-world";
import { IconRail } from "./icon-rail";
import { MotionPreference } from "./motion-preference";

/**
 * A still of the paper with the scratchpad open beside it: the hero's scene
 * once it has finished.
 */
export function PaperStill() {
  return (
    <Frame>
      <MotionPreference>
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
                slotRef={{ current: null }}
              />
            </div>
            <Scratchpad
              abstractDone
              todoRef={{ current: null }}
              idea={{ text: IDEA_TYPING.at(-1)?.text ?? "", typing: false }}
              fading={false}
              ideasRef={{ current: null }}
            />
          </div>
        </div>
      </MotionPreference>
    </Frame>
  );
}
