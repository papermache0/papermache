import { OpenWaitlistButton } from "../waitlist/open-waitlist-button";
import { Section } from "./section";

export function Closing() {
  return (
    <Section
      id="join"
      labelledBy="join-heading"
      className="isolate overflow-x-clip pb-40 md:pb-60"
    >
      <div className="relative flex flex-col items-center py-16 text-center md:py-24">
        <Glow />
        <h2 id="join-heading" className="heading-1 text-balance">
          Get early access
        </h2>
        <OpenWaitlistButton size="sm" className="mt-8" />
      </div>
    </Section>
  );
}

/** The hero's blue and teal light, so the page ends as it began. */
function Glow() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 inset-y-[12%] -z-10 mx-auto max-w-[860px]"
    >
      <div className="absolute top-0 left-0 h-full w-[58%] rounded-full bg-tissue-blue opacity-60 blur-[70px] md:blur-[110px] dark:opacity-35" />
      <div className="absolute top-[6%] right-0 h-[88%] w-[54%] rounded-full bg-tissue-teal opacity-55 blur-[70px] md:blur-[110px] dark:opacity-30" />
    </div>
  );
}
