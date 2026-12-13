// Waitlist rules shared by the form and the server action. No server
// dependencies here, so client components can import it.

export const WAITLIST_ROLES = [
  "student",
  "researcher",
  "lab_lead",
  "rd_team",
  "other",
] as const;

export type WaitlistRole = (typeof WAITLIST_ROLES)[number];

/**
 * Answers to "What do you write papers in today?". The label is what's
 * stored in Resend as current_tool; "other" stores the text typed instead.
 */
export const CURRENT_TOOLS = [
  { value: "overleaf", label: "Overleaf" },
  { value: "word", label: "Microsoft Word" },
  { value: "google_docs", label: "Google Docs" },
  { value: "notion", label: "Notion" },
  { value: "typst", label: "Typst" },
  { value: "latex", label: "LaTeX" },
  { value: "other", label: "Other" },
] as const;

export type CurrentToolChoice = (typeof CURRENT_TOOLS)[number]["value"];

export const EMAIL_MAX_LENGTH = 254;
export const CURRENT_TOOL_MAX_LENGTH = 200;

// One @, no spaces, a dot in the domain. Deliverability is the mail
// server's job; this only rejects input that can't be an address.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type WaitlistEntry = {
  email: string;
  role: WaitlistRole;
  currentTool: string | null;
};

export type WaitlistFieldErrors = {
  email?: "invalid";
  role?: "missing";
  /** "Other" was chosen but no tool was entered. */
  currentToolOther?: "missing";
};

export type ParseResult =
  | { ok: true; entry: WaitlistEntry }
  | { ok: false; fields: WaitlistFieldErrors }
  // Input the form can't produce, such as an unknown tool choice.
  | { ok: false; malformed: true };

function isRole(value: string): value is WaitlistRole {
  return (WAITLIST_ROLES as readonly string[]).includes(value);
}

function findTool(value: string) {
  return CURRENT_TOOLS.find((tool) => tool.value === value);
}

/**
 * Validates and normalises a submission. Emails are trimmed and
 * lowercased. The tool question is optional, but choosing "Other" makes
 * its text field required.
 */
export function parseWaitlistEntry(input: {
  email: string;
  role: string;
  currentTool: string;
  currentToolOther: string;
}): ParseResult {
  const email = input.email.trim().toLowerCase();
  const role = input.role;
  const otherTool = input.currentToolOther.trim();

  const tool = input.currentTool === "" ? null : findTool(input.currentTool);
  if (tool === undefined || otherTool.length > CURRENT_TOOL_MAX_LENGTH) {
    return { ok: false, malformed: true };
  }

  const emailValid =
    email.length <= EMAIL_MAX_LENGTH && EMAIL_PATTERN.test(email);
  const otherMissing = tool?.value === "other" && otherTool === "";

  if (!emailValid || !isRole(role) || otherMissing) {
    return {
      ok: false,
      fields: {
        ...(emailValid ? {} : { email: "invalid" }),
        ...(isRole(role) ? {} : { role: "missing" }),
        ...(otherMissing ? { currentToolOther: "missing" } : {}),
      },
    };
  }

  const currentTool =
    tool === null ? null : tool.value === "other" ? otherTool : tool.label;

  return { ok: true, entry: { email, role, currentTool } };
}
