import { WaitlistForm } from "../waitlist/waitlist-form";
import { measure, Section } from "./section";

/** Anchor the header button scrolls to. */
export const JOIN_SECTION_ID = "join";

export function Closing() {
  return (
    <Section id={JOIN_SECTION_ID} labelledBy="join-heading">
      <h2 id="join-heading" className="heading-2">
        Get early access
      </h2>
      <p className={`body mt-6 ${measure}`}>
        Join the waitlist, and we&apos;ll email you when papermache opens.
      </p>
      <div className="mt-12 max-w-[560px]">
        <WaitlistForm variant="full" />
      </div>
    </Section>
  );
}
