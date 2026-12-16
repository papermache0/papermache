import type { ReactNode } from "react";

/** The page's content column: 1200 px wide, with a gutter either side. */
export const container = "mx-auto w-full max-w-[1200px] px-6 md:px-10";

type SectionProps = {
  id?: string;
  /** id of the heading that names the section. */
  labelledBy?: string;
  className?: string;
  children: ReactNode;
};

/** A page section: generous vertical room, nothing else. */
export function Section({ id, labelledBy, className = "", children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`scroll-mt-16 py-24 md:py-40 ${className}`}
    >
      <div className={container}>{children}</div>
    </section>
  );
}
