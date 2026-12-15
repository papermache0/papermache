import { CombAvatar } from "./comb-avatar";
import { CONTRIBUTORS, type ContributorId } from "./history-data";
import { Avatar } from "./primitives";

/** A contributor's avatar, whether a person or the agent Comb. */
export function ContributorAvatar({
  id,
  size,
}: {
  id: ContributorId;
  size: number;
}) {
  const person = CONTRIBUTORS.find((c) => c.id === id)?.person;
  return person ? (
    <Avatar person={person} size={size} />
  ) : (
    <CombAvatar size={size} />
  );
}
