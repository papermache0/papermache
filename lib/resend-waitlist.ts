import "server-only";
import { Resend } from "resend";
import type { WaitlistEntry } from "./waitlist";

export type AddContactOutcome = "added" | "already_exists" | "failed";

/**
 * Adds a waitlist sign-up as a Resend contact.
 *
 * RESEND_API_KEY must be a key with contacts access. Contacts are created
 * without a segment, so they land in the account's default list.
 *
 * role and current_tool are sent as contact properties. Resend only
 * accepts properties that already exist, so create both (type: string)
 * in the dashboard. If they're missing, the contact is still saved,
 * without them, and a warning is logged.
 */
export async function addWaitlistContact(
  entry: WaitlistEntry,
): Promise<AddContactOutcome> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("waitlist: RESEND_API_KEY is not set");
    return "failed";
  }

  const resend = new Resend(apiKey);

  // Resend doesn't document what creating a duplicate contact does, so
  // look the email up first. Existing contacts are left unchanged.
  const existing = await resend.contacts.get({ email: entry.email });
  if (existing.data) return "already_exists";
  if (existing.error.name !== "not_found") {
    console.error("waitlist: contact lookup failed", existing.error.name);
    return "failed";
  }

  const created = await resend.contacts.create({
    email: entry.email,
    properties: {
      role: entry.role,
      ...(entry.currentTool ? { current_tool: entry.currentTool } : {}),
    },
  });
  if (!created.error) return "added";

  // Most likely the role or current_tool property hasn't been created in
  // Resend. Keep the sign-up: save the email without properties.
  if (created.error.name === "validation_error") {
    console.warn(
      "waitlist: contact rejected with properties, retrying without them:",
      created.error.message,
    );
    const retry = await resend.contacts.create({ email: entry.email });
    if (!retry.error) return "added";
    console.error("waitlist: contact create failed", retry.error.name);
    return "failed";
  }

  console.error("waitlist: contact create failed", created.error.name);
  return "failed";
}
