import { Section } from "./section";

export function OpenSource() {
  return (
    <Section labelledBy="open-source-heading" className="border-t border-line">
      <div className="mx-auto flex max-w-[760px] flex-col items-center text-center">
        <h2 id="open-source-heading" className="heading-1 text-balance">
          Open source, hosted or yours
        </h2>
        <p className="body-large mt-8 max-w-[44ch] text-pretty text-fg-muted">
          papermache is open source. Run it on your own servers for free, or let
          us host it so you can get on with the research.
        </p>
      </div>
    </Section>
  );
}
