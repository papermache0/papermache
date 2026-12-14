import { AppWindow } from "../mock/app-window";
import { OpenWaitlistButton } from "../waitlist/open-waitlist-button";
import { container } from "./section";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="pt-24 md:pt-40">
      <div
        className={`${container} grid gap-8 md:grid-cols-2 md:items-start md:gap-24`}
      >
        <h1
          id="hero-heading"
          className="max-w-[18ch] text-[36px] leading-[1.06] font-medium tracking-[-0.03em] text-balance md:text-[46px]"
        >
          Fully <Whole>open-source,</Whole> <Whole>Apache-licensed</Whole>{" "}
          research infrastructure
        </h1>
        <div className="flex flex-col items-start md:items-end md:justify-self-end md:text-right">
          <p className="max-w-[42ch] text-[16px] leading-[1.6] text-pretty text-fg-muted">
            Papermache empowers you to work on groundbreaking research with{" "}
            <Whole>real-time</Whole> collaboration with human and AI{" "}
            <Whole>co-authors</Whole>, <Whole>built-in</Whole> data stores right
            beside your drafts, and <Whole>on-demand</Whole> infrastructure to
            run your heaviest analysis.
          </p>
          <OpenWaitlistButton size="sm" className="mt-6" />
        </div>
      </div>

      {/* The product, aligned with the text above. The window keeps
          desktop proportions (16:10) at every width. */}
      <div className={`${container} mt-20 md:mt-28`}>
        <AppWindow />
      </div>
    </section>
  );
}

/** Keeps a hyphenated word on one line instead of breaking at the hyphen. */
function Whole({ children }: { children: string }) {
  return <span className="whitespace-nowrap">{children}</span>;
}
