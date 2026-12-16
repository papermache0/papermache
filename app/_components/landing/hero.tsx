import { AppWindow } from "../mock/app-window";
import { OpenWaitlistButton } from "../waitlist/open-waitlist-button";
import { container } from "./section";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="isolate overflow-x-clip pt-24 md:pt-40"
    >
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
            <Whole>real-time</Whole> collaboration for human and agentic{" "}
            <Whole>co-authors</Whole>, a <Whole>built-in</Whole>{" "}
            database right beside your draft, and <Whole>on-demand</Whole>{" "}
            infrastructure to run your heaviest analysis.
          </p>
          <OpenWaitlistButton size="sm" className="mt-6" />
        </div>
      </div>

      {
        /* The product starts at the text's left edge and runs just past the
          right of the screen. It keeps desktop proportions (16:10) at every width. */
      }
      <div className={`${container} mt-20 md:mt-28`}>
        <div className="relative w-[calc(100%+(100vw-100%)/2+max(12px,1vw))]">
          <Glow />
          <AppWindow />
        </div>
      </div>
    </section>
  );
}

/**
 * Soft light behind the product, spilling past its frame onto the page,
 * equally above and below it.
 * Two blurred tissue-colour fields; quieter in dark mode.
 */
function Glow() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -inset-x-[12%] -inset-y-[20%] -z-10"
    >
      <div className="absolute top-[15%] left-0 h-[70%] w-[55%] rounded-full bg-tissue-blue opacity-80 blur-[140px] dark:opacity-45" />
      <div className="absolute top-[17.5%] right-[15%] h-[65%] w-[50%] rounded-full bg-tissue-teal opacity-70 blur-[140px] dark:opacity-35" />
    </div>
  );
}

/** Keeps a hyphenated word on one line instead of breaking at the hyphen. */
function Whole({ children }: { children: string }) {
  return <span className="whitespace-nowrap">{children}</span>;
}
