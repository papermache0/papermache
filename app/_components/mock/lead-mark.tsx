/**
 * Marks a project lead: a tiny hexagon after their name, small enough that
 * two leads can sit one above the other. It says what it means when pointed
 * at; the space around it makes that easier to do.
 */
export function LeadMark() {
  return (
    <span
      data-focus="lead"
      className="group relative -mx-1.5 inline-flex p-1.5"
    >
      <svg
        viewBox="0 0 10 10"
        className="size-2.5 text-(--teal-deep) dark:text-tissue-teal"
        aria-hidden="true"
      >
        {/* The stroke rounds the corners. */}
        <path
          d="M5 1.2 8.3 3.1V6.9L5 8.8 1.7 6.9V3.1Z"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
      <span className="pointer-events-none absolute bottom-full left-1/2 z-10 -translate-x-1/2 rad-7 bg-fg px-2.5 py-1.5 fs-12 leading-none whitespace-nowrap text-page opacity-0 transition-opacity duration-150 group-hover:opacity-100">
        Project lead
      </span>
    </span>
  );
}
