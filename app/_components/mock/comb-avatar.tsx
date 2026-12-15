import Image from "next/image";

/**
 * The agent's avatar: the papermache mark inset on a soft disc, at the
 * people's avatar size, like a headshot on its backdrop. `size` is in
 * design px.
 */
export function CombAvatar({ size = 32 }: { size?: number }) {
  return (
    <span
      className="flex flex-none items-center justify-center rounded-full bg-fg/7"
      style={{
        width: `calc(var(--u) * ${size})`,
        height: `calc(var(--u) * ${size})`,
      }}
    >
      <Image
        src="/papermache-mark.svg"
        alt=""
        width={20}
        height={20}
        loading="eager"
        className="size-[62.5%]"
      />
    </span>
  );
}
