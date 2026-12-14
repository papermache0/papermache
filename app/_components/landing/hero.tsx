import { AppWindow } from "../mock/app-window";
import { OpenWaitlistButton } from "../waitlist/open-waitlist-button";
import { container } from "./section";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="pt-24 md:pt-40">
      <div className={`${container} flex flex-col items-center text-center`}>
        <p className="font-mono text-[12px] tracking-[0.08em] text-fg-muted uppercase">
          Open research, built together
        </p>
        <h1
          id="hero-heading"
          className="display mt-8 max-w-[12ch] text-balance md:max-w-[14ch]"
        >
          The paper, the data, and the credit, in one place.
        </h1>
        <p className="body-large mt-8 max-w-[40ch] text-pretty text-fg-muted md:text-[20px]">
          papermache is an open-source research bench. Write papers with your
          co-authors, keep your datasets beside the draft, and publish with every
          contribution on the record.
        </p>
        <div className="mt-11 flex flex-col items-center gap-4">
          <OpenWaitlistButton size="lg" />
          <p className="text-[13px] text-fg-muted">
            Free for individuals, students, and universities.
          </p>
        </div>
      </div>

      {/* The product, on a quiet stage. The window keeps desktop
          proportions (16:10) at every width. */}
      <div className="mx-auto mt-20 w-full max-w-[1360px] px-3 md:mt-28 md:px-10">
        <div className="rounded-[20px] bg-subtle p-3 sm:p-6 md:rounded-[28px] md:p-12 lg:p-16">
          <AppWindow />
        </div>
      </div>
    </section>
  );
}
