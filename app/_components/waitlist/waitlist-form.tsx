"use client";

import {
  CURRENT_TOOL_MAX_LENGTH,
  CURRENT_TOOLS,
  EMAIL_MAX_LENGTH,
  WAITLIST_ROLES,
  type WaitlistRole,
} from "@/lib/waitlist";
import { useActionState, useEffect, useId, useRef, useState } from "react";
import {
  joinWaitlist,
  type JoinWaitlistFormState,
} from "../../_actions/join-waitlist";
import { Button } from "../ui/button";
import { SelectField, TextField } from "../ui/field";
import { InlineMessage } from "../ui/inline-message";

// Labels for the stored role values. Typed as a full record, so adding a
// role in the domain fails the build here until it has a label.
const ROLE_LABELS: Record<WaitlistRole, string> = {
  student: "Student",
  researcher: "Researcher",
  lab_lead: "Lab lead",
  rd_team: "R&D team",
  other: "Other",
};

const ROLE_ERROR = "Choose your role.";
const EMAIL_ERROR = "Enter a valid email address.";
const OTHER_TOOL_ERROR = "Enter the tool you use.";

const initialState: JoinWaitlistFormState = { status: "idle" };

type WaitlistFormProps = {
  variant: "compact" | "full";
};

export function WaitlistForm({ variant }: WaitlistFormProps) {
  const compact = variant === "compact";
  const [state, formAction, pending] = useActionState(
    joinWaitlist,
    initialState,
  );

  // Controlled values, so a failed or invalid submission keeps what the
  // person typed (React resets uncontrolled fields after an action).
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [currentTool, setCurrentTool] = useState("");
  const [otherTool, setOtherTool] = useState("");

  const id = useId();
  const noteId = `${id}-note`;
  const emailRef = useRef<HTMLInputElement>(null);
  const roleRef = useRef<HTMLSelectElement>(null);
  const otherToolRef = useRef<HTMLInputElement>(null);

  const fields = state.status === "invalid" ? state.fields : {};
  const emailError = fields.email ? EMAIL_ERROR : undefined;
  const roleError = fields.role ? ROLE_ERROR : undefined;
  const otherToolError = fields.currentToolOther ? OTHER_TOOL_ERROR : undefined;

  // Move focus to the first field with an error after each submission.
  useEffect(() => {
    if (state.status !== "invalid") return;
    if (state.fields.email) emailRef.current?.focus();
    else if (state.fields.role) roleRef.current?.focus();
    else if (state.fields.currentToolOther) otherToolRef.current?.focus();
  }, [state]);

  if (state.status === "joined") {
    return (
      <InlineMessage tone="success">
        You&apos;re on the list. We&apos;ll email you at {state.email} when
        papermache opens.
      </InlineMessage>
    );
  }

  if (state.status === "already_joined") {
    return (
      <InlineMessage tone="success">
        {state.email} is already on the list. We&apos;ll email you when
        papermache opens.
      </InlineMessage>
    );
  }

  return (
    <form
      action={formAction}
      noValidate
      aria-describedby={noteId}
      className="relative flex flex-col gap-5 rounded-md border border-line bg-white p-6"
    >
      {state.status === "unavailable" && (
        <InlineMessage tone="error">
          We couldn&apos;t add you to the list. Check your connection and try
          again.
        </InlineMessage>
      )}

      <div
        className={
          compact
            ? "flex flex-col gap-4 md:flex-row md:items-start"
            : "flex flex-col gap-5"
        }
      >
        <TextField
          ref={emailRef}
          label="Email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          spellCheck={false}
          required
          maxLength={EMAIL_MAX_LENGTH}
          placeholder="you@university.edu"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          error={emailError}
          className={compact ? "md:flex-1" : ""}
        />

        <SelectField
          ref={roleRef}
          label="I'm a"
          name="role"
          required
          value={role}
          onChange={(event) => setRole(event.target.value)}
          error={roleError}
          className={compact ? "md:w-52" : ""}
        >
          <option value="" disabled hidden></option>
          {WAITLIST_ROLES.map((value) => (
            <option key={value} value={value}>
              {ROLE_LABELS[value]}
            </option>
          ))}
        </SelectField>

        {!compact && (
          <SelectField
            label="What do you write papers in today?"
            name="current_tool"
            value={currentTool}
            onChange={(event) => setCurrentTool(event.target.value)}
            help="Optional."
          >
            <option value=""></option>
            {CURRENT_TOOLS.map((tool) => (
              <option key={tool.value} value={tool.value}>
                {tool.label}
              </option>
            ))}
          </SelectField>
        )}

        {/* Revealed by "Other". Focused on reveal, since the person just
            chose to type an answer. */}
        {!compact && currentTool === "other" && (
          <TextField
            ref={otherToolRef}
            label="Which tool?"
            name="current_tool_other"
            type="text"
            autoComplete="off"
            required
            autoFocus
            maxLength={CURRENT_TOOL_MAX_LENGTH}
            value={otherTool}
            onChange={(event) => setOtherTool(event.target.value)}
            error={otherToolError}
          />
        )}

        <Honeypot id={`${id}-website`} />

        <div
          className={
            compact ? "flex flex-col gap-2" : "flex flex-col md:items-start"
          }
        >
          {/* In the compact row, an empty label-height spacer lines the
              button up with the inputs rather than their labels. */}
          {compact && (
            <span aria-hidden="true" className="ui-label invisible hidden md:block">
              &nbsp;
            </span>
          )}
          <Button type="submit" disabled={pending} className="w-full md:w-auto">
            {pending ? "Joining" : "Join the waitlist"}
          </Button>
        </div>
      </div>

      <p id={noteId} className="small text-ink-muted">
        We only use your email to tell you when papermache opens.
      </p>
    </form>
  );
}

/** Hidden from people and assistive tech; bots fill it in. */
function Honeypot({ id }: { id: string }) {
  return (
    <div
      aria-hidden="true"
      className="absolute -left-[10000px] size-px overflow-hidden"
    >
      <label htmlFor={id}>Website</label>
      <input
        id={id}
        name="website"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        defaultValue=""
      />
    </div>
  );
}
