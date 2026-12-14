import { LedgerScene } from "../mock/scenes";
import { Section } from "./section";

export function Credit() {
  return (
    <Section labelledBy="credit-heading" className="border-t border-line">
      <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <h2 id="credit-heading" className="heading-2 max-w-[12ch] text-balance">
            Every contributor, on the record
          </h2>
          <div className="mt-8 flex max-w-[44ch] flex-col gap-5 text-[17px] leading-[1.6] text-fg-muted">
            <p>
              papermache records every contribution as it happens, so credit
              doesn&apos;t depend on who remembers what at submission time.
              Every published paper keeps its history.
            </p>
            <p>
              Adding a contributor never costs you anything. Open is free, and
              Lab is priced per lab, not per person.
            </p>
          </div>
        </div>
        <div className="lg:col-span-7">
          <LedgerScene />
        </div>
      </div>
    </Section>
  );
}
