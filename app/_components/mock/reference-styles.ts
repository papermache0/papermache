/**
 * The ways a style can cite a source in the text, with what comes between
 * it and the sentence, and after it.
 */
const CITATIONS = {
  comma: [" ", "(Zhang et al., 2020)", "."],
  space: [" ", "(Zhang et al. 2020)", "."],
  page: [" ", "(Zhang et al. 112)", "."],
  square: [" ", "[1]", "."],
  round: [" ", "(1)", "."],
  raised: [".", "¹", ""],
} as const;

const STYLES: Record<string, keyof typeof CITATIONS> = {
  "APA, 7th edition": "comma",
  ACS: "raised",
  AGU: "comma",
  AIP: "raised",
  "AMA, 11th edition": "raised",
  APS: "square",
  APSA: "space",
  ASA: "space",
  BMJ: "raised",
  "Chicago, author and date": "space",
  "Chicago, notes": "raised",
  "CSE, name and year": "space",
  "Elsevier Harvard": "comma",
  "Harvard, Cite Them Right": "comma",
  IEEE: "square",
  "MHRA, notes": "raised",
  "MLA, 9th edition": "page",
  Nature: "raised",
  OSCOLA: "raised",
  PLOS: "square",
  PNAS: "round",
  Science: "round",
  "Springer, author and date": "space",
  "The Lancet": "raised",
  "Turabian, author and date": "space",
  Vancouver: "square",
};

export const REFERENCE_STYLES = Object.keys(STYLES).map((name) => ({
  value: name,
  label: name,
}));

/** The end of a sentence from the paper, citing a source in a style. */
export function example(style: string) {
  const [before, citation, after] = CITATIONS[STYLES[style]];
  return {
    before: `…cover crops build soil carbon${before}`,
    citation,
    after,
  };
}
