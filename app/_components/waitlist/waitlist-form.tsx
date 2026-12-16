"use client";

import {
  CURRENT_TOOL_MAX_LENGTH,
  CURRENT_TOOLS,
  EMAIL_MAX_LENGTH,
  WAITLIST_ROLES,
  type WaitlistRole,
} from "@/lib/waitlist";
import {
  type ReactNode,
  startTransition,
  useActionState,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import {
  joinWaitlist,
  type JoinWaitlistFormState,
} from "../../_actions/join-waitlist";
import { Button } from "../ui/button";
import { SelectField, TextField } from "../ui/field";
import { ErrorMessage } from "../ui/error-message";

// Labels for the stored role values. Typed as a full record, so adding a
// role fails the build here until it has a label.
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

/** The dialog is named and described by these, whichever state it's in. */
export const WAITLIST_HEADING_ID = "waitlist-heading";
export const WAITLIST_DESCRIPTION_ID = "waitlist-description";

const initialState: JoinWaitlistFormState = { status: "idle" };

export function WaitlistForm({ onClose }: { onClose: () => void }) {
  const [state, formAction, pending] = useActionState(
    joinWaitlist,
    initialState,
  );

  // Controlled, as choosing "Other" reveals another field.
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [currentTool, setCurrentTool] = useState("");
  const [otherTool, setOtherTool] = useState("");

  const id = useId();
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

  if (state.status === "joined" || state.status === "already_joined") {
    return (
      <>
        <Heading title="You're on the list">
          {state.status === "joined"
            ? `We'll email you at ${state.email} when Papermache opens.`
            : `${state.email} is already on the list. We'll email you when Papermache opens.`}
        </Heading>
        <div className="mt-6 flex justify-end">
          {/* Takes focus from the button that's gone, so the message is
              read out and Enter closes the dialog. */}
          <Button
            autoFocus
            aria-describedby={WAITLIST_DESCRIPTION_ID}
            onClick={onClose}
          >
            Done
          </Button>
        </div>
      </>
    );
  }

  return (
    <form
      // Not the form's `action`: React resets a form after its action,
      // which would blank both selects whenever there's an error.
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        startTransition(() => formAction(data));
      }}
      noValidate
      className="relative flex flex-col"
    >
      <Heading title="Get early access">
        Join the waitlist, and we&apos;ll email you when Papermache opens.
      </Heading>

      <div className="mt-6 flex flex-col gap-5">
        {state.status === "unavailable" && (
          <ErrorMessage>
            We couldn&apos;t add you to the list. Check your connection and try
            again.
          </ErrorMessage>
        )}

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
        />

        <SelectField
          ref={roleRef}
          label="I'm a"
          name="role"
          required
          value={role}
          onChange={(event) => setRole(event.target.value)}
          error={roleError}
        >
          <option value="" disabled hidden>
            Choose one
          </option>
          {WAITLIST_ROLES.map((value) => (
            <option key={value} value={value}>
              {ROLE_LABELS[value]}
            </option>
          ))}
        </SelectField>

        <SelectField
          label="What do you write papers in today?"
          name="current_tool"
          value={currentTool}
          onChange={(event) => setCurrentTool(event.target.value)}
          optional
        >
          <option value="">Choose one</option>
          {CURRENT_TOOLS.map((tool) => (
            <option key={tool.value} value={tool.value}>
              {tool.label}
            </option>
          ))}
        </SelectField>

        {/* Revealed by "Other". Focused on reveal, since the person just
          chose to type an answer. */}
        {currentTool === "other" && (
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
      </div>

      <Honeypot id={`${id}-website`} />

      <p className="mt-5 text-[13px] leading-[1.5] text-fg-muted">
        We only use your email to tell you when Papermache opens.
      </p>
      <div className="mt-6 flex justify-end gap-2">
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" disabled={pending}>
          {pending ? "Joining" : "Join the waitlist"}
        </Button>
      </div>
    </form>
  );
}

function Heading({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <h2
        id={WAITLIST_HEADING_ID}
        className="text-[20px] leading-[1.3] font-medium tracking-[-0.015em]"
      >
        {title}
      </h2>
      <p
        id={WAITLIST_DESCRIPTION_ID}
        className="mt-1 text-[14px] leading-[1.6] text-pretty wrap-anywhere text-fg-muted"
      >
        {children}
      </p>
    </>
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
