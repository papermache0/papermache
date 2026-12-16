import "server-only";
import { createHash } from "node:crypto";
import { Resend } from "resend";

// Resend only sends from a domain that's verified in the account.
const FROM = "Papermache <support@m.papermache.co>";

const SUBJECT = "You're on the waitlist";

const TEXT = `Thanks for your interest in Papermache. You're on the list, and we'll email you when it opens.

If you didn't sign up, reply to this email and we'll remove you.`;

/**
 * Tells someone they're on the waitlist. Call it only for a new sign-up.
 *
 * It never fails the sign-up: they're already saved, so a problem is only
 * logged. The idempotency key stops a double click sending it twice. It's
 * a hash, as an email address can be too long for a key.
 */
export async function sendWaitlistEmail(email: string): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("waitlist: RESEND_API_KEY is not set");
    return;
  }

  const key = createHash("sha256").update(email).digest("hex");
  const { error } = await new Resend(apiKey).emails.send(
    { from: FROM, to: email, subject: SUBJECT, text: TEXT },
    { idempotencyKey: `waitlist-joined/${key}` },
  );
  if (error) {
    console.error("waitlist: email not sent:", error.name, error.message);
  }
}
