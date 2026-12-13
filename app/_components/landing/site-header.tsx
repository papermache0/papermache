import Image from "next/image";
import { ButtonLink } from "../ui/button";
import { JOIN_SECTION_ID } from "./closing";

export function SiteHeader() {
  return (
    <header className="flex min-h-11 items-center justify-between gap-4 py-8">
      <Image
        src="/papermache-lockup.svg"
        alt="papermache"
        width={140}
        height={40}
        loading="eager"
        unoptimized
      />
      <ButtonLink href={`#${JOIN_SECTION_ID}`} variant="quiet">
        Join the waitlist
      </ButtonLink>
    </header>
  );
}
