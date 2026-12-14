import Image from "next/image";
import { OpenWaitlistButton } from "../waitlist/open-waitlist-button";
import { container } from "./section";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-page/80 backdrop-blur-xl backdrop-saturate-150">
      <div className={`${container} flex h-16 items-center justify-between gap-4`}>
        <a href="#top" className="-mx-2 flex min-h-11 items-center rounded-[10px] px-2">
          <Image
            src="/papermache-lockup.svg"
            alt="papermache"
            width={126}
            height={36}
            loading="eager"
            unoptimized
          />
        </a>
        <OpenWaitlistButton className="h-9 px-4 text-[13px]" />
      </div>
    </header>
  );
}
