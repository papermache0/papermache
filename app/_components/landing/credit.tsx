import { measure, Section } from "./section";

export function Credit() {
  return (
    <Section labelledBy="credit-heading">
      <h2 id="credit-heading" className="heading-2">
        Every contributor, on the record
      </h2>
      <div className={`body mt-6 flex flex-col gap-4 ${measure}`}>
        <p>
          papermache records every contribution as it happens, so credit
          doesn&apos;t depend on who remembers what at submission time. Every
          published paper keeps its history.
        </p>
        <p>
          Adding a contributor never costs you anything. Open is free, and Lab
          is priced per lab, not per person.
        </p>
      </div>
    </Section>
  );
}
