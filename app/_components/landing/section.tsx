import type { ReactNode } from "react";

/** Readable measure for body text: 60 to 75 characters. */
export const measure = "max-w-[62ch]";

type SectionProps = {
  id?: string;
  /** id of the heading that names the section. */
  labelledBy?: string;
  children: ReactNode;
};

/** A page section: a hairline above and space-9 (96 px) of room. */
export function Section({ id, labelledBy, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className="scroll-mt-6 border-t border-line py-24"
    >
      {children}
    </section>
  );
}
