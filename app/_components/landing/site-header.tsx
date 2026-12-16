import Image from "next/image";
import { OpenWaitlistButton } from "../waitlist/open-waitlist-button";
import { container } from "./section";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-page/80 backdrop-blur-xl backdrop-saturate-150">
      <div
        className={`${container} flex h-14 items-center justify-between gap-4`}
      >
        <a
          href="#top"
          className="-mx-2 flex min-h-11 items-center rounded-[10px] px-2"
        >
          <Image
            src="/papermache-wordmark.svg"
            alt="Papermache"
            width={134}
            height={26}
            loading="eager"
            unoptimized
          />
        </a>
        <OpenWaitlistButton />
      </div>
    </header>
  );
}
