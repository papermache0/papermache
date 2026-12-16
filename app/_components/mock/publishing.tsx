"use client";

import { motion, Reorder, useDragControls } from "motion/react";
import type { PointerEvent, ReactNode, Ref } from "react";
import { AgentPill } from "./agent-pill";
import { AppWorld, Frame } from "./app-world";
import { ContributorAvatar } from "./contributor-avatar";
import { Button, Select } from "./controls";
import { type Content, ExportDialog, Tick } from "./export-dialog";
import { CONTRIBUTORS, type ContributorId } from "./history-data";
import { LeadMark } from "./lead-mark";
import { Icon } from "./lucide";
import { example, REFERENCE_STYLES } from "./reference-styles";
import { SettingsNav } from "./side-nav";

/*
 * The paper's publishing settings, in its Settings tab. On the left, what it says
 * and who sees it: the byline, the citation style and the publish status.
 * On the right, where copies of it go.
 */

export type Status = "draft" | "internal" | "review" | "public";
export type Archive = "arxiv" | "zenodo";
export type Sending = "idle" | "sending" | "sent";

export type PublishingState = {
  /** Everyone, in the order they're listed: the authors, then the rest. */
  order: ContributorId[];
  /** Who's acknowledged instead of being on the byline. */
  thanked: ContributorId[];
  style: string;
  status: Status;
  arxiv: Sending;
  zenodo: Sending;
  /** Whether the API's code is showing. */
  code?: boolean;
  /** The download dialog: whether it's open, and what's ticked in it. */
  exporting?: boolean;
  contents: Content[];
};

const LEAD: ContributorId = "mildred";

// Leo is the last author and Nia is off the byline, as the history says.
export const PUBLISHING: PublishingState = {
  order: ["mildred", "meshach", "wen", "comb", "leo", "nia"],
  thanked: ["nia"],
  style: REFERENCE_STYLES[0].value,
  status: "internal",
  arxiv: "idle",
  zenodo: "idle",
  contents: ["Paper", "References"],
};

/** Takes people off the byline: they follow the authors, in the same order. */
export function acknowledge(
  order: ContributorId[],
  thanked: ContributorId[],
): Pick<PublishingState, "order" | "thanked"> {
  return {
    order: [
      ...order.filter((id) => !thanked.includes(id)),
      ...order.filter((id) => thanked.includes(id)),
    ],
    thanked,
  };
}

type Change = (patch: Partial<PublishingState>) => void;
type ViewProps = {
  state: PublishingState;
  onChange?: Change;
  onSend?: (archive: Archive) => void;
  /** The API's code, coloured on the server. */
  code: ReactNode;
};
type PartProps = Pick<ViewProps, "state" | "onChange">;

/** The publishing settings, in a frame of their own. */
export function Publishing(props: ViewProps) {
  return (
    <Frame>
      <PublishingWorld {...props} />
    </Frame>
  );
}

export function PublishingWorld({
  worldRef,
  overlay,
  ...view
}: ViewProps & { worldRef?: Ref<HTMLDivElement>; overlay?: ReactNode }) {
  const { state, onChange } = view;
  return (
    <AppWorld
      tab="Settings"
      worldRef={worldRef}
      overlay={
        <>
          <ExportDialog
            open={state.exporting ?? false}
            contents={state.contents}
            onChange={(contents) => onChange?.({ contents })}
            onClose={() => onChange?.({ exporting: false })}
          />
          {overlay}
        </>
      }
    >
      <div className="flex min-h-0 flex-1 gap-14 px-14 pt-6">
        <SettingsNav current="Publishing" />
        <div className="flex min-w-0 flex-1 justify-center">
          <div data-focus="columns" className="flex gap-40">
            <div className="flex w-[calc(var(--u)*400)] flex-none flex-col gap-13">
              <Byline state={state} onChange={onChange} />
              <References state={state} onChange={onChange} />
              <PublishStatus state={state} onChange={onChange} />
            </div>
            <div className="w-[calc(var(--u)*370)] flex-none">
              <Copies {...view} />
            </div>
          </div>
        </div>
      </div>
    </AppWorld>
  );
}

function Title({ children }: { children: string }) {
  return <h2 className="fs-18 font-medium text-fg">{children}</h2>;
}

/* Byline ----------------------------------------------------------------- */

/**
 * Everyone who worked on the paper: its authors, dragged into the order
 * they're printed, then anyone who isn't one.
 */
function Byline({ state, onChange }: PartProps) {
  const { order, thanked } = state;
  const isAuthor = (id: ContributorId) => !thanked.includes(id);
  return (
    <section data-focus="byline">
      <Title>Byline</Title>
      <p className="fs-14 leading-[1.6] text-fg-muted">
        Unselected contributors are acknowledged in the Appendix
      </p>
      {onChange ? (
        <Reorder.Group
          axis="y"
          values={order}
          onReorder={(next) => onChange(acknowledge(next, thanked))}
          className="mt-4 flex flex-col"
        >
          {order.map((id) => (
            <DraggableContributor
              key={id}
              id={id}
              author={isAuthor(id)}
              onPress={() =>
                onChange(
                  acknowledge(
                    order,
                    isAuthor(id)
                      ? [...thanked, id]
                      : thanked.filter((other) => other !== id),
                  ),
                )
              }
            />
          ))}
        </Reorder.Group>
      ) : (
        // In a scene, each row slides to its place in the list. The draggable
        // ones are measured on screen, where the scene's camera is moving
        // too, and would be sent flying. It's `top` and not a transform so
        // the scene's pointer, which reads layout, can find the row.
        <ul
          className="relative mt-4"
          style={{ height: `calc(var(--u) * ${order.length * 40})` }}
        >
          {CONTRIBUTORS.map(({ id }) => (
            <motion.li
              key={id}
              initial={false}
              animate={{
                top: `${(order.indexOf(id) / order.length) * 100}%`,
              }}
              transition={{ type: "spring", duration: 0.5, bounce: 0.1 }}
              className={`absolute inset-x-0 ${ROW}`}
            >
              <Contributor id={id} author={isAuthor(id)} />
            </motion.li>
          ))}
        </ul>
      )}
    </section>
  );
}

const ROW = "flex h-10 items-center gap-2.5 fs-14";

/** A row dragged by its grip, so the rest of it can be pressed. */
function DraggableContributor({
  id,
  author,
  onPress,
}: {
  id: ContributorId;
  author: boolean;
  onPress: () => void;
}) {
  const drag = useDragControls();
  return (
    <Reorder.Item
      value={id}
      dragListener={false}
      dragControls={drag}
      data-author={id}
      className={`relative ${ROW}`}
    >
      <Contributor
        id={id}
        author={author}
        onPress={onPress}
        onGrip={(e) => drag.start(e)}
      />
    </Reorder.Item>
  );
}

function Contributor({
  id,
  author,
  onPress,
  onGrip,
}: {
  id: ContributorId;
  author: boolean;
  onPress?: () => void;
  onGrip?: (e: PointerEvent) => void;
}) {
  return (
    <>
      {/* Only authors are in an order. */}
      <span
        onPointerDown={onGrip}
        className={`cursor-grab touch-none text-fg-subtle active:cursor-grabbing ${
          author ? "" : "invisible"
        }`}
      >
        <Icon name="grip" className="size-4" />
      </span>
      <span
        data-tick={id}
        onClick={onPress}
        className={`flex items-center gap-3 ${author ? "text-fg" : "text-fg-muted"}`}
      >
        <Tick on={author} />
        <span className="flex items-center gap-2">
          <ContributorAvatar id={id} size={20} />
          {CONTRIBUTORS.find((c) => c.id === id)?.name}
          {id === "comb" && <AgentPill />}
        </span>
      </span>
      {id === LEAD && <LeadMark />}
    </>
  );
}

/* Citation style --------------------------------------------------------- */

/**
 * The style the paper's citations and reference list are set in, with a
 * sentence to show it.
 */
function References({ state, onChange }: PartProps) {
  const { style } = state;
  const { before, citation, after } = example(style);
  return (
    <section data-focus="references">
      <Title>Citation style</Title>
      <div data-focus="style" className="mt-4">
        <Select
          options={REFERENCE_STYLES}
          value={style}
          onSelect={onChange && ((next) => onChange({ style: next }))}
        />
      </div>
      <p className="mt-3 fs-13 text-fg-muted">
        Example:{" "}
        <q className="italic">
          {before}
          <span className="font-medium text-fg">{citation}</span>
          {after}
        </q>
      </p>
    </section>
  );
}

/* Publish status --------------------------------------------------------- */

// From the fewest people to the most.
const STATUSES: { value: Status; label: string; note: string }[] = [
  { value: "draft", label: "Draft", note: "Contributors only" },
  {
    value: "internal",
    label: "Internal",
    note: "Organisation members only",
  },
  {
    value: "review",
    label: "Peer review",
    note: "Reviewers need a Papermache account",
  },
  { value: "public", label: "Public", note: "Anyone on the web" },
];

function PublishStatus({ state, onChange }: PartProps) {
  return (
    <section data-focus="status">
      <Title>Publish status</Title>
      <ul className="mt-4 flex flex-col">
        {STATUSES.map(({ value, label, note }) => {
          const chosen = state.status === value;
          return (
            <li
              key={value}
              data-option={value}
              onClick={() => onChange?.({ status: value })}
              className="flex h-9 items-center gap-3 fs-14 whitespace-nowrap"
            >
              <span
                className={`flex size-4.5 flex-none items-center justify-center rounded-full border-[length:calc(var(--u)*2)] ${
                  chosen ? "border-fg" : "border-fg/25"
                }`}
              >
                {chosen && <span className="size-2 rounded-full bg-fg" />}
              </span>
              <span className="text-fg-muted">
                <span className="text-fg">{label}.</span> {note}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/* Archives and exports --------------------------------------------------- */

/**
 * Where copies of the paper go. The authors can download one or use the
 * API at any time; an archive's is for good, so the paper has to be public.
 */
function Copies({ state, onChange, onSend, code }: ViewProps) {
  const open = state.status === "public";
  const agent = !state.thanked.includes("comb");
  return (
    <section data-focus="copies">
      <Title>Archives and exports</Title>
      <p className="fs-14 leading-[1.6] text-fg-muted">
        Keep a copy, or send one somewhere lasting.
      </p>
      {!open && (
        <div className="mt-4">
          <Callout>Make the paper public to archive it</Callout>
        </div>
      )}
      <ul className="mt-6 flex flex-col gap-6">
        <Row name="Export" note="The paper and everything behind it">
          <span data-press="export">
            <Button
              icon="download"
              onPress={() => onChange?.({ exporting: true })}
            >
              Download
            </Button>
          </span>
        </Row>
        <ArchiveRow
          id="arxiv"
          name="arXiv"
          note={
            state.arxiv === "sent"
              ? "Waiting for arXiv's moderators"
              : "Preprint server"
          }
          // Its policy: AI tools shouldn't be listed as authors.
          problem={agent ? "arXiv doesn't accept agents as authors" : undefined}
          sending={state.arxiv}
          open={open}
          onSend={onSend}
        />
        <ArchiveRow
          id="zenodo"
          name="Zenodo"
          note={
            state.zenodo === "sent"
              ? // A test prefix, so it can't be anyone's real DOI.
                "doi.org/10.5072/zenodo.260034"
              : "The paper and its data, with a DOI"
          }
          sending={state.zenodo}
          open={open}
          onSend={onSend}
        />
        <li>
          <RowLine name="API" note="Pull the paper into your site">
            <span data-press="code">
              <Button
                icon="code"
                onPress={() => onChange?.({ code: !state.code })}
              >
                {state.code ? "Hide code" : "See code"}
              </Button>
            </span>
          </RowLine>
          <div
            className={`grid transition-[grid-template-rows,opacity,visibility] duration-300 ease-out motion-reduce:transition-none ${
              state.code
                ? "grid-rows-[1fr]"
                : "invisible grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="min-h-0 overflow-hidden">
              <div className="pt-4">{code}</div>
            </div>
          </div>
        </li>
      </ul>
    </section>
  );
}

function ArchiveRow({
  id,
  name,
  note,
  problem,
  sending,
  open,
  onSend,
}: {
  id: Archive;
  name: string;
  note: string;
  /** Why this archive would turn the paper down, if it would. */
  problem?: string;
  sending: Sending;
  open: boolean;
  onSend?: (archive: Archive) => void;
}) {
  const ready = open && !problem;
  return (
    <li>
      <RowLine name={name} note={note}>
        {sending === "idle" ? (
          <span data-send={id} className={ready ? "" : "opacity-40"}>
            <Button icon="upload" onPress={() => ready && onSend?.(id)}>
              Send
            </Button>
          </span>
        ) : (
          // No longer a button, so no fill.
          <span className="flex items-center gap-2 py-1.5 fs-13 text-fg-muted">
            <Icon
              name={sending === "sent" ? "check" : "loader"}
              className={`size-4 ${sending === "sent" ? "" : "animate-spin"}`}
            />
            {sending === "sent" ? "Sent" : "Sending"}
          </span>
        )}
      </RowLine>
      {problem && sending === "idle" && (
        <div className="mt-2.5">
          <Callout thin>{problem}</Callout>
        </div>
      )}
    </li>
  );
}

/** Says what stands in the way, and so what to do about it. */
function Callout({
  thin = false,
  children,
}: {
  thin?: boolean;
  children: string;
}) {
  return (
    <p
      className={`flex items-center gap-2 bg-tissue-orange/20 text-(--warning) dark:bg-tissue-orange/12 dark:text-tissue-orange ${
        thin ? "rad-7 px-2.5 py-1.5 fs-12" : "rad-10 px-3.5 py-2.5 fs-13"
      }`}
    >
      <Icon name="alert" className={thin ? "size-3.5" : "size-4"} />
      {children}
    </p>
  );
}

type RowProps = { name: string; note: string; children: ReactNode };

function Row(props: RowProps) {
  return (
    <li>
      <RowLine {...props} />
    </li>
  );
}

/** A destination's name on the left, and its button on the right. */
function RowLine({ name, note, children }: RowProps) {
  return (
    <div className="flex items-center gap-6">
      <span className="min-w-0 flex-1">
        <span className="block fs-14 text-fg">{name}</span>
        <span className="block fs-13 text-fg-muted">{note}</span>
      </span>
      {children}
    </div>
  );
}
