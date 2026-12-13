import { measure, Section } from "./section";

export function Problem() {
  return (
    <Section labelledBy="problem-heading">
      <h2 id="problem-heading" className="heading-2">
        A paper is more than its manuscript
      </h2>
      <p className={`body mt-6 ${measure}`}>
        The draft lives in one tool, the data sits in a shared drive, the
        analysis runs on someone&apos;s laptop, and authorship gets settled at
        the end from memory. papermache keeps the paper, its data, and its
        history together from the first draft to publication.
      </p>
    </Section>
  );
}
