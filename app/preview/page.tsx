import type { Metadata } from "next";
import { CodeBlock } from "../_components/mock/code-block";
import { DataRoom, SCRIPT_CODE } from "../_components/mock/data-room";
import { HistoryPreview } from "./history-preview";
import { PublishingPreview } from "./publishing-preview";
import { API_CODE } from "../_components/mock/publishing-code";
import { DiscussionPreview, PaperPreview } from "./paper-previews";

// Every designed tab of the app on one page, in tab order, for design review
// and screenshots. It may grow into an interactive demo. Not linked from the
// site, and search engines are asked to leave it out.

export const metadata: Metadata = {
  title: "App preview",
  robots: { index: false, follow: false },
};

export default function Preview() {
  const code = <CodeBlock code={SCRIPT_CODE} />;
  const screens = [
    { id: "paper", screen: <PaperPreview /> },
    {
      id: "data-database",
      screen: <DataRoom section="Database" code={code} />,
    },
    { id: "data-scripts", screen: <DataRoom section="Scripts" code={code} /> },
    {
      id: "data-artefacts",
      screen: <DataRoom section="Artefacts" code={code} />,
    },
    { id: "discussions", screen: <DiscussionPreview /> },
    { id: "history", screen: <HistoryPreview /> },
    {
      id: "publishing",
      screen: (
        <PublishingPreview
          code={<CodeBlock code={API_CODE} lang="javascript" />}
        />
      ),
    },
  ];
  return (
    <main className="mx-auto flex max-w-[1440px] flex-col gap-12 px-6 py-12">
      {screens.map(({ id, screen }) => (
        <div
          key={id}
          id={id}
          className="overflow-hidden rounded-[16px] border border-line"
        >
          {screen}
        </div>
      ))}
    </main>
  );
}
