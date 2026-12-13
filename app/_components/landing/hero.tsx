import { WaitlistForm } from "../waitlist/waitlist-form";
import { measure } from "./section";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="pt-16 pb-24 md:pt-24">
      <p className="label text-ink-muted">Open research, built together</p>
      <h1 id="hero-heading" className="display mt-5 max-w-[14ch] text-balance">
        The paper, the data, and the credit, in one place.
      </h1>
      <p className={`body-large mt-6 ${measure}`}>
        papermache is an open-source research bench. Write papers with your
        co-authors, keep your datasets beside the draft, and publish with every
        contribution on the record.
      </p>
      <div className="mt-12 max-w-[800px]">
        <WaitlistForm variant="compact" />
        <p className="small mt-4 text-ink-muted">
          Free for individuals, students, and universities.
        </p>
      </div>
    </section>
  );
}
