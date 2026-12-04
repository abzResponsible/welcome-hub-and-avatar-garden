// Deterministic generated avatars: the same seed always draws the same avatar,
// and each profile's seed is unique in the database.

export const AVATAR_GRID = 7;
const HALF = Math.ceil(AVATAR_GRID / 2); // 4 columns, mirrored to 7

export type AvatarSpec = {
  background: string;
  primary: string;
  secondary: string;
  /** Row-major 7x7 grid: 0 empty, 1 primary dot, 2 secondary dot. */
  cells: number[];
};

function hash128(input: string): [number, number, number, number] {
  let h1 = 1779033703;
  let h2 = 3144134277;
  let h3 = 1013904242;
  let h4 = 2773480762;
  for (let i = 0; i < input.length; i++) {
    const k = input.charCodeAt(i);
    h1 = h2 ^ Math.imul(h1 ^ k, 597399067);
    h2 = h3 ^ Math.imul(h2 ^ k, 2869860233);
    h3 = h4 ^ Math.imul(h3 ^ k, 951274213);
    h4 = h1 ^ Math.imul(h4 ^ k, 2716044179);
  }
  h1 = Math.imul(h3 ^ (h1 >>> 18), 597399067);
  h2 = Math.imul(h4 ^ (h2 >>> 22), 2869860233);
  h3 = Math.imul(h1 ^ (h3 >>> 17), 951274213);
  h4 = Math.imul(h2 ^ (h4 >>> 19), 2716044179);
  h1 ^= h2 ^ h3 ^ h4;
  h2 ^= h1;
  h3 ^= h1;
  h4 ^= h1;
  return [h1 >>> 0, h2 >>> 0, h3 >>> 0, h4 >>> 0];
}

export function avatarSpec(seed: string): AvatarSpec {
  const [a, b, c, d] = hash128(seed);
  const hue = c % 360;
  const hue2 = (hue + 40 + (d % 140)) % 360;

  const cells: number[] = new Array<number>(AVATAR_GRID * AVATAR_GRID).fill(0);
  let any = false;
  for (let row = 0; row < AVATAR_GRID; row++) {
    for (let col = 0; col < HALF; col++) {
      const bit = row * HALF + col; // 0..27
      if (((a >>> bit) & 1) === 0) continue;
      any = true;
      const value = ((b >>> bit) & 1) === 1 ? 2 : 1;
      cells[row * AVATAR_GRID + col] = value;
      cells[row * AVATAR_GRID + (AVATAR_GRID - 1 - col)] = value;
    }
  }
  if (!any) cells[Math.floor(cells.length / 2)] = 1;

  return {
    background: `oklch(0.93 0.04 ${hue})`,
    primary: `oklch(0.48 0.1 ${hue})`,
    secondary: `oklch(0.7 0.11 ${hue2})`,
    cells,
  };
}

/** A string that is equal for two seeds only when their avatars look the same. */
export function avatarSignature(seed: string): string {
  const spec = avatarSpec(seed);
  return [spec.background, spec.primary, spec.secondary, spec.cells.join("")].join("|");
}
