import type { ReactNode } from "react";
import {
  ComputeIcon,
  DataRoomIcon,
  PaperIcon,
  PublishIcon,
} from "../icons/feature-icons";
import { AccentDot, type AccentTone } from "../ui/accent-dot";
import { measure, Section } from "./section";

type Feature = {
  title: string;
  body: string;
  icon: ReactNode;
  accent: AccentTone;
};

const features: Feature[] = [
  {
    title: "Write together",
    body: "Draft with your co-authors in one paper. Drafts stay private until you publish.",
    icon: <PaperIcon />,
    accent: "writing",
  },
  {
    title: "Keep data beside the paper",
    body: "Every paper gets its own data room, and your organisation gets one more for shared datasets. Each starts at 10 GB.",
    icon: <DataRoomIcon />,
    accent: "data",
  },
  {
    title: "Run analysis on compute credit",
    body: "Choose the hardware and pay by the minute from your compute credit. Lab plans include credit every month.",
    icon: <ComputeIcon />,
    accent: "review",
  },
  {
    title: "Publish and keep the history",
    body: "When you publish, papermache hosts the paper and keeps its history. Send it wherever you choose, or pull it into your own site as Markdown through the API.",
    icon: <PublishIcon />,
    accent: "publishing",
  },
];

export function Features() {
  return (
    <Section>
      <ul className="grid grid-cols-1 gap-16 md:grid-cols-2">
        {features.map((feature) => (
          <li key={feature.title} className="flex flex-col">
            <div className="flex items-center gap-3 text-ink-muted">
              {feature.icon}
              <AccentDot tone={feature.accent} />
            </div>
            <h3 className="heading-3 mt-5">{feature.title}</h3>
            <p className={`body mt-3 text-ink-muted ${measure}`}>
              {feature.body}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
