import { Section } from "./section";

export function Problem() {
  return (
    <Section labelledBy="problem-heading">
      <div className="grid gap-8 md:grid-cols-12 md:gap-10">
        <h2
          id="problem-heading"
          className="text-[15px] font-medium text-fg md:col-span-3 md:pt-3"
        >
          A paper is more than its manuscript
        </h2>
        <p className="text-[28px] leading-[1.25] font-medium tracking-[-0.025em] text-pretty text-fg-subtle md:col-span-9 md:text-[44px] md:leading-[1.15] md:tracking-[-0.03em]">
          The draft lives in one tool, the data sits in a shared drive, the
          analysis runs on someone&apos;s laptop, and authorship gets settled at
          the end from memory.{" "}
          <span className="text-fg">
            papermache keeps the paper, its data, and its history together from
            the first draft to publication.
          </span>
        </p>
      </div>
    </Section>
  );
}
