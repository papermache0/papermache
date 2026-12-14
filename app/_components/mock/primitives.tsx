import type { CSSProperties, ReactNode } from "react";

/*
 * Building blocks for the product illustrations. Not interactive, and
 * hidden from assistive tech: the page copy says the same things in words.
 * Names, files, and figures are placeholders.
 */

type MockCanvasProps = {
  /** Design size in pixels. The canvas keeps this aspect ratio. */
  width: number;
  height: number;
  className?: string;
  children: ReactNode;
};

/**
 * A fixed-proportion drawing surface. Inside it, one design pixel is
 * `--u`, and Tailwind spacing is rescaled to match, so `p-4`, `fs-13` and
 * `rad-8` shrink with the canvas like an image would. Text sizes use fs-*
 * and radii use rad-*, never pixel values.
 */
export function MockCanvas({
  width,
  height,
  className = "",
  children,
}: MockCanvasProps) {
  return (
    <div
      aria-hidden="true"
      className={`@container w-full select-none ${className}`}
    >
      <div
        className="relative w-full fs-13 leading-[1.45]"
        style={
          {
            aspectRatio: `${width} / ${height}`,
            "--u": `calc(100cqw / ${width})`,
            "--spacing": "calc(var(--u) * 4)",
          } as CSSProperties
        }
      >
        {children}
      </div>
    </div>
  );
}

/**
 * A placeholder person. `photo` is a headshot served from
 * public/mock/avatars/ (Pixabay, Pixabay Content Licence, cropped to
 * 192 px); without one, the avatar shows initials.
 */
type Person = {
  initials: string;
  name: string;
  tone: AvatarTone;
  photo?: string;
};
type AvatarTone = "blue" | "teal" | "gloss" | "ink";

export const people = {
  amara: {
    initials: "AO",
    name: "Amara Okafor",
    tone: "blue",
    photo: "/mock/avatars/amara.jpg",
  },
  kwame: {
    initials: "KM",
    name: "Kwame Mensah",
    tone: "teal",
    photo: "/mock/avatars/kwame.jpg",
  },
  leo: {
    initials: "LB",
    name: "Leo Brandt",
    tone: "gloss",
    photo: "/mock/avatars/leo.jpg",
  },
  wen: {
    initials: "WL",
    name: "Wen Li",
    tone: "ink",
    photo: "/mock/avatars/wen.jpg",
  },
  nia: {
    initials: "NM",
    name: "Nia Mwangi",
    tone: "blue",
    photo: "/mock/avatars/nia.jpg",
  },
} satisfies Record<string, Person>;

const avatarTones: Record<AvatarTone, string> = {
  blue: "bg-tissue-blue text-ink-navy",
  teal: "bg-tissue-teal text-ink-navy",
  gloss: "bg-glue-gloss text-ink-navy",
  ink: "bg-fg text-page",
};

/** Cursor and selection colours, one per tone. */
export const cursorTones: Record<
  AvatarTone,
  { caret: string; flag: string; selection: string }
> = {
  blue: {
    caret: "bg-tissue-blue",
    flag: "bg-tissue-blue text-ink-navy",
    selection: "bg-tissue-blue/30",
  },
  teal: {
    caret: "bg-tissue-teal",
    flag: "bg-tissue-teal text-ink-navy",
    selection: "bg-tissue-teal/30",
  },
  gloss: {
    caret: "bg-glue-gloss",
    flag: "bg-glue-gloss text-ink-navy",
    selection: "bg-glue-gloss/50",
  },
  ink: { caret: "bg-fg", flag: "bg-fg text-page", selection: "bg-fg/10" },
};

/** A round avatar. `size` is in design px. */
export function Avatar({
  person,
  size = 24,
}: {
  person: Person;
  size?: number;
}) {
  return (
    <span
      className={`inline-flex flex-none items-center justify-center overflow-hidden rounded-full font-medium ${avatarTones[person.tone]}`}
      style={{
        width: `calc(var(--u) * ${size})`,
        height: `calc(var(--u) * ${size})`,
        fontSize: `calc(var(--u) * ${Math.round(size * 0.36)})`,
      }}
    >
      {person.photo ? (
        // Plain <img>: a tiny decorative picture inside a scaled canvas,
        // where next/image's fixed sizes don't apply.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={person.photo} alt="" className="size-full object-cover" />
      ) : size >= 20 ? (
        person.initials
      ) : null}
    </span>
  );
}

export function AvatarStack({
  list,
  size = 24,
}: {
  list: Person[];
  size?: number;
}) {
  return (
    <span className="flex items-center">
      {list.map((person, index) => (
        <span
          key={person.initials}
          className={`flex rounded-full ring-2 ring-surface ${index > 0 ? "-ml-1.5" : ""}`}
        >
          <Avatar person={person} size={size} />
        </span>
      ))}
    </span>
  );
}

/** A collaborator's caret with a name flag above it. */
export function Caret({ person }: { person: Person }) {
  const tone = cursorTones[person.tone];
  return (
    <span className="relative inline-block h-[1.2em] w-[calc(var(--u)*2)] translate-y-[0.2em] align-baseline">
      <span className={`absolute inset-0 rad-1 ${tone.caret}`} />
      <span
        className={`absolute bottom-full left-0 mb-px rad-3 px-1 py-px fs-10 leading-[1.3] font-medium whitespace-nowrap ${tone.flag}`}
      >
        {person.name}
      </span>
    </span>
  );
}

/** The lab's logo: a sprout on teal. `size` is in design px. */
export function OrgLogo({ size = 24 }: { size?: number }) {
  return (
    <span
      className="flex flex-none items-center justify-center rad-7 bg-tissue-teal text-ink-navy"
      style={{
        width: `calc(var(--u) * ${size})`,
        height: `calc(var(--u) * ${size})`,
      }}
    >
      <Glyph name="sprout" className="size-[66%]" />
    </span>
  );
}

/** Three window controls, drawn neutral so they read in both themes. */
export function WindowControls() {
  return (
    <span className="flex gap-2">
      <span className="size-3 rounded-full bg-line-strong" />
      <span className="size-3 rounded-full bg-line-strong" />
      <span className="size-3 rounded-full bg-line-strong" />
    </span>
  );
}

export function Pill({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 fs-12 leading-none text-fg-muted ${className}`}
    >
      {children}
    </span>
  );
}

export function Dot({ className }: { className: string }) {
  return <span className={`size-1.5 flex-none rounded-full ${className}`} />;
}

/** Small outline glyphs, drawn on a 16 px grid. */
const glyphs = {
  doc: "M4 1.5h5l3 3v10H4z M9 1.5v3h3 M6 8h4 M6 10.5h4",
  database:
    "M3 4c0-1.4 2.2-2.5 5-2.5s5 1.1 5 2.5-2.2 2.5-5 2.5S3 5.4 3 4z M3 4v8c0 1.4 2.2 2.5 5 2.5s5-1.1 5-2.5V4 M3 8c0 1.4 2.2 2.5 5 2.5s5-1.1 5-2.5",
  chip: "M4 4h8v8H4z M6.5 6.5h3v3h-3z M6 1.5V4 M10 1.5V4 M6 12v2.5 M10 12v2.5 M1.5 6H4 M1.5 10H4 M12 6h2.5 M12 10h2.5",
  globe:
    "M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z M1.5 8h13 M8 1.5c1.8 1.8 2.6 4 2.6 6.5S9.8 12.7 8 14.5C6.2 12.7 5.4 10.5 5.4 8S6.2 3.3 8 1.5z",
  folder: "M1.5 4V13h13V5.5H7.5L6 4z",
  file: "M4 1.5h5l3 3v10H4z M9 1.5v3h3",
  play: "M5 3.5v9l7-4.5z",
  clock: "M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z M8 4.5V8l2.5 1.5",
  search: "M7 2.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9z M10.5 10.5l3.5 3.5",
  check: "M3 8.5l3 3 7-7",
  sprout:
    "M8 14.5V7.5 M8 9.5C8 6.5 5.8 4.5 2.5 4.5c0 3 2.2 5 5.5 5z M8 7.5c0-2.8 2.2-5 5.5-5 0 2.8-2.2 5-5.5 5z",
} as const;

export function Glyph({
  name,
  className = "",
}: {
  name: keyof typeof glyphs;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      className={`size-4 flex-none ${className}`}
    >
      <path
        d={glyphs[name]}
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
