/**
 * The brand's accent mark: an 8 px dot. Tissue colours appear only as
 * marks like this, never as text or fills.
 */
export type AccentTone = "writing" | "data" | "review" | "publishing" | "error";

const tones: Record<AccentTone, string> = {
  writing: "bg-tissue-blue",
  data: "bg-tissue-teal",
  // Glue Gloss is close to Gesso, so it gets a hairline ring to stay visible.
  review: "bg-glue-gloss shadow-[inset_0_0_0_1px_rgba(20,33,61,0.18)]",
  publishing: "bg-ink-navy",
  error: "bg-error",
};

export function AccentDot({ tone }: { tone: AccentTone }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block size-2 flex-none rounded-full ${tones[tone]}`}
    />
  );
}
