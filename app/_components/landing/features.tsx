import type { ReactNode } from "react";
import { CodeBlock } from "../mock/code-block";
import { SCRIPT_CODE } from "../mock/data-room";
import { DataScene } from "../mock/data-scene";
import { HistoryScene } from "../mock/history-scene";
import { API_CODE } from "../mock/publishing-code";
import { PublishingScene } from "../mock/publishing-scene";
import { WriteScene } from "../mock/write-scene";
import { Section } from "./section";

type Feature = { title: string; body: string; scene: ReactNode };

// Two rows: wide then narrow, then narrow then wide.
const rows: [Feature, Feature][] = [
  [
    {
      title: "Collaborate with human and agentic co-authors",
      body: "Write together in one shared draft and keep every conversation about it in one shared discussion your agents can read too, not in email threads.",
      scene: <WriteScene />,
    },
    {
      title: "Store and process research data",
      body: "Keep each paper's data and files in its data room, run your scripts against them, and scale up to on-demand compute for heavy analysis.",
      scene: <DataScene code={<CodeBlock code={SCRIPT_CODE} />} />,
    },
  ],
  [
    {
      title: "See who did what, and when",
      body: "History keeps a full log of every change to the paper and its data, and shows how much each contributor has done.",
      scene: <HistoryScene />,
    },
    {
      title: "Publish and archive on your terms",
      body: "Choose who's on the byline and who can read the paper. Send it to arXiv and Zenodo, or pull it into your own website through the API.",
      scene: (
        <PublishingScene
          code={<CodeBlock code={API_CODE} lang="javascript" />}
        />
      ),
    },
  ],
];

/**
 * A bento grid of glass cards. In each, a close-up of Papermache fades
 * out into the glass frame, and the text sits on the glass below it.
 * On hover a card widens and its neighbour narrows; the close-up keeps its
 * scale, so widening shows more of the window.
 */
export function Features() {
  return (
    <Section className="pt-0!">
      <div className="flex flex-col gap-3">
        {rows.map((row, r) => (
          <ul
            key={r}
            className="group/row flex flex-col gap-3 @container md:flex-row"
          >
            {row.map((feature, i) => (
              <Card
                key={feature.title}
                feature={feature}
                // The first row starts wide, the second narrow.
                wide={(i === 0) === (r === 0)}
              />
            ))}
          </ul>
        ))}
      </div>
    </Section>
  );
}

const glass =
  "rounded-[22px] border border-[rgb(255_255_255/0.7)] bg-[rgb(255_255_255/0.35)] p-1.5 shadow-[inset_0_1px_0_rgb(255_255_255/0.6),0_30px_80px_-40px_rgb(0_0_0/0.2)] backdrop-blur-2xl backdrop-saturate-150 dark:border-[rgb(255_255_255/0.12)] dark:bg-[rgb(255_255_255/0.05)] dark:shadow-[inset_0_1px_0_rgb(255_255_255/0.08),0_30px_80px_-40px_rgb(0_0_0/0.9)]";

// Makes a close-up's window fill its stage, drawn taller than 16:10, with
// the stage's own grey backdrop cleared.
const fill =
  "[&_.stage]:bg-transparent [&_.stage-canvas>div]:aspect-[960/500]! [&_.stage-window]:top-0 [&_.stage-window]:left-0 [&_.stage-window]:size-full [&_.stage-window]:rounded-none [&_.stage-window]:border-0 [&_.stage-window]:shadow-none";

function Card({ feature, wide }: { feature: Feature; wide: boolean }) {
  return (
    <li
      data-feature-card
      className={`${glass} relative isolate flex min-w-0 flex-col transition-[flex-grow] duration-500 ease-[cubic-bezier(0.2,0,0,1)] motion-reduce:transition-none ${
        wide ? "md:flex-[7]" : "md:flex-[5]"
      } md:group-has-[li:hover]/row:flex-[4] md:hover:flex-[8]!`}
    >
      {/* The card's own glow, behind the close-up only. It shows through
          the glass rim and spills softly past the top and sides, and fades
          out before the text. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[6%] top-[2%] -z-10 h-[52%]"
      >
        <div className="absolute top-0 left-0 h-full w-[60%] rounded-full bg-tissue-blue opacity-55 blur-[70px] dark:opacity-30" />
        <div className="absolute top-[12%] right-0 h-[80%] w-[55%] rounded-full bg-tissue-teal opacity-50 blur-[70px] dark:opacity-25" />
      </div>
      {/* The close-up is drawn at the width of a widened card (two thirds
          of the row) and cut off on the right, so it never rescales. It
          takes whatever height the text leaves, so when a widened card's
          text wraps onto fewer lines, the close-up shows more. */}
      <div
        aria-hidden="true"
        className={`min-h-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_bottom,black_60%,transparent)] ${fill} rounded-[16px] bg-surface`}
      >
        <div className="md:w-[67cqw]">{feature.scene}</div>
      </div>
      {/* The text rests on the card's base. */}
      <div className="flex-none px-6 pt-5 pb-6 md:px-7">
        <h3 className="text-[20px] leading-[1.3] font-medium tracking-[-0.015em]">
          {feature.title}
        </h3>
        <p className="mt-2 max-w-[46ch] text-[16px] leading-[1.6] text-fg-muted">
          {feature.body}
        </p>
      </div>
    </li>
  );
}
