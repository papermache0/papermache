import { measure, Section } from "./section";

export function OpenSource() {
  return (
    <Section labelledBy="open-source-heading">
      <h2 id="open-source-heading" className="heading-2">
        Open source, hosted or yours
      </h2>
      <p className={`body mt-6 ${measure}`}>
        papermache is open source. Run it on your own servers for free, or let
        us host it so you can get on with the research.
      </p>
    </Section>
  );
}
