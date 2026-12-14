import type { ReactNode } from "react";
import { Section } from "./section";

/** One statement under the hero: why the full context matters. */
export function Problem() {
  return (
    <Section
      labelledBy="problem-heading"
      // More room from the hero above, less before the features below.
      className="pt-32! pb-16! md:pt-56! md:pb-24!"
    >
      <h2
        id="problem-heading"
        className="max-w-[30ch] text-[24px] leading-[1.3] font-medium tracking-[-0.02em] text-pretty text-fg-subtle md:text-[32px] dark:text-fg-muted md:leading-[1.25] md:tracking-[-0.025em]"
      >
        {/* Dim throughout; the words that carry the idea in full colour. */}
        Give your <Lit>agents</Lit> full{" "}
        <Lit>context</Lit>, including discussions, data and{" "}
        <Lit>who did what</Lit>, so they&apos;ll help you do{" "}
        <Lit>work you&apos;re proud of</Lit>.
      </h2>
    </Section>
  );
}

function Lit({ children }: { children: ReactNode }) {
  return <span className="text-fg">{children}</span>;
}
