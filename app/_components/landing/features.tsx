import type { ReactNode } from "react";
import { ComputeScene, DataScene, PublishScene, WriteScene } from "../mock/scenes";
import { Section } from "./section";

type Feature = { title: string; body: string; scene: ReactNode };

const features: Feature[] = [
  {
    title: "Write together",
    body: "Draft with your co-authors in one paper. Drafts stay private until you publish.",
    scene: <WriteScene />,
  },
  {
    title: "Keep data beside the paper",
    body: "Every paper gets its own data room, and your organisation gets one more for shared datasets. Each starts at 10 GB.",
    scene: <DataScene />,
  },
  {
    title: "Run analysis on compute credit",
    body: "Choose the hardware and pay by the minute from your compute credit. Lab plans include credit every month.",
    scene: <ComputeScene />,
  },
  {
    title: "Publish and keep the history",
    body: "When you publish, papermache hosts the paper and keeps its history. Send it wherever you choose, or pull it into your own site as Markdown through the API.",
    scene: <PublishScene />,
  },
];

export function Features() {
  return (
    <Section className="pt-0!">
      <ul className="grid grid-cols-1 gap-x-10 gap-y-20 md:grid-cols-2 md:gap-y-28">
        {features.map((feature) => (
          <li key={feature.title}>
            {feature.scene}
            <h3 className="mt-8 text-[20px] leading-[1.3] font-medium tracking-[-0.015em]">
              {feature.title}
            </h3>
            <p className="mt-2 max-w-[46ch] text-[16px] leading-[1.6] text-fg-muted">
              {feature.body}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
