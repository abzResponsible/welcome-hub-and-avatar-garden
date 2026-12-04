import { AVATAR_GRID, avatarSpec } from "@/lib/avatar";
import { cn } from "@/lib/utils";

type Props = {
  seed: string;
  /** Accessible name; omit when the avatar sits next to the member's name. */
  label?: string;
  className?: string;
};

const STEP = 10;
const PAD = 15;
const SIZE = PAD * 2 + STEP * (AVATAR_GRID - 1);

export function MemberAvatar({ seed, label, className }: Props) {
  const spec = avatarSpec(seed);
  const a11y = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };

  return (
    <svg
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      className={cn("size-10 shrink-0 rounded-full", className)}
      {...a11y}
    >
      <rect width={SIZE} height={SIZE} fill={spec.background} />
      {spec.cells.map((cell, i) =>
        cell === 0 ? null : (
          <circle
            key={i}
            cx={PAD + (i % AVATAR_GRID) * STEP}
            cy={PAD + Math.floor(i / AVATAR_GRID) * STEP}
            r={cell === 1 ? 4.2 : 3.2}
            fill={cell === 1 ? spec.primary : spec.secondary}
          />
        ),
      )}
    </svg>
  );
}
