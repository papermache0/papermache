"use server";

import { addWaitlistContact } from "@/lib/resend-waitlist";
import { sendWaitlistEmail } from "@/lib/waitlist-email";
import { parseWaitlistEntry, type WaitlistFieldErrors } from "@/lib/waitlist";

export type JoinWaitlistFormState =
  | { status: "idle" }
  | { status: "joined"; email: string }
  | { status: "already_joined"; email: string }
  | { status: "unavailable" }
  | { status: "invalid"; fields: WaitlistFieldErrors };

function field(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

/**
 * Validates a waitlist submission and adds it to Resend as a contact.
 * New contacts get an email to say they're on the list.
 */
export async function joinWaitlist(
  _previous: JoinWaitlistFormState,
  formData: FormData,
): Promise<JoinWaitlistFormState> {
  // Honeypot: people never see this field, so a value means a bot.
  // Report success so the bot learns nothing, and store nothing.
  if (field(formData, "website") !== "") {
    return { status: "joined", email: field(formData, "email").trim() };
  }

  const parsed = parseWaitlistEntry({
    email: field(formData, "email"),
    role: field(formData, "role"),
    currentTool: field(formData, "current_tool"),
    currentToolOther: field(formData, "current_tool_other"),
  });

  if (!parsed.ok) {
    return "malformed" in parsed
      ? { status: "unavailable" }
      : { status: "invalid", fields: parsed.fields };
  }

  const outcome = await addWaitlistContact(parsed.entry);
  switch (outcome) {
    case "added":
      // Awaited, not left to run after the response, where it could be lost.
      await sendWaitlistEmail(parsed.entry.email);
      return { status: "joined", email: parsed.entry.email };
    case "already_exists":
      return { status: "already_joined", email: parsed.entry.email };
    case "failed":
      return { status: "unavailable" };
  }
}
