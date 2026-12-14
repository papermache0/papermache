import Image from "next/image";
import { OpenWaitlistButton } from "../waitlist/open-waitlist-button";
import { Section } from "./section";

export function Closing() {
  return (
    <Section id="join" labelledBy="join-heading" className="border-t border-line">
      <div className="flex flex-col items-center py-8 text-center md:py-16">
        <Image
          src="/papermache-mark.svg"
          alt=""
          width={56}
          height={56}
          unoptimized
        />
        <h2 id="join-heading" className="heading-1 mt-10">
          Get early access
        </h2>
        <p className="body-large mt-6 max-w-[40ch] text-fg-muted">
          Join the waitlist, and we&apos;ll email you when papermache opens.
        </p>
        <OpenWaitlistButton size="lg" className="mt-10" />
      </div>
    </Section>
  );
}
