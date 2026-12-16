import { PaperStill } from "../mock/paper-still";
import { Section } from "./section";

const ways = [
  {
    title: "Self host Papermache",
    body: "Every feature is available in the public code.",
  },
  {
    title: "Use Papermache Cloud",
    body: "We run everything so you can focus on the research.",
  },
];

export function OpenSource() {
  return (
    <Section labelledBy="open-source-heading" className="overflow-x-clip">
      {/* On a desktop, the words down the left, title at the top and the two
          ways to run it at the foot, with the app filling the right. Stacked
          on smaller screens, with the app in between. */}
      <div className="grid gap-y-14 lg:grid-cols-2 lg:grid-rows-[auto_1fr]">
        <div className="lg:pt-30 lg:pr-20 xl:pr-32">
          <h2
            id="open-source-heading"
            className="text-[32px] leading-[1.15] font-medium tracking-[-0.03em] text-balance"
          >
            Make it work wherever, and however, you like
          </h2>
          <p className="mt-5 max-w-[40ch] text-[17px] leading-[1.6] text-pretty text-fg-muted">
            Papermache is open source and Apache licensed. Run it on your own
            servers for free or host your works on our cloud infrastructure.
          </p>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none relative isolate select-none lg:col-start-2 lg:row-span-2 lg:row-start-1"
        >
          <div className="absolute -inset-x-[6%] -top-[6%] -z-10 h-[80%]">
            <div className="absolute top-0 left-0 h-full w-[60%] rounded-full bg-tissue-blue opacity-50 blur-[90px] dark:opacity-25" />
            <div className="absolute top-[10%] right-0 h-[80%] w-[55%] rounded-full bg-tissue-teal opacity-45 blur-[90px] dark:opacity-20" />
          </div>
          {/* Always wider than the space to its right, so it runs off the
              edge of the page; it fades at the foot, as there's more below. */}
          <div className="w-[max(100%+80px,820px)] overflow-hidden rounded-tl-[20px] border border-r-0 border-b-0 border-fg/5 [mask-image:linear-gradient(to_bottom,black_70%,transparent)] lg:w-[max(50vw+100px,1120px)]">
            <PaperStill />
          </div>
        </div>

        <ul className="grid gap-10 sm:grid-cols-2 sm:gap-12 xl:gap-16 lg:self-end lg:pr-20 lg:pb-30 xl:pr-32">
          {ways.map(({ title, body }) => (
            <li key={title}>
              <h3 className="text-[15px] leading-[1.3] font-medium tracking-[-0.015em]">
                {title}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-pretty text-fg-muted">
                {body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
