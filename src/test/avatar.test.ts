import { describe, expect, it } from "vitest";

import { avatarSignature } from "@/lib/avatar";

describe("Member avatars", () => {
  it("draws the same avatar every time for the same member", () => {
    const seed = "3f0b6c1e-8a55-4f0e-9a51-2d6f2f6f9b10";
    expect(avatarSignature(seed)).toBe(avatarSignature(seed));
  });

  it("gives every member a different avatar", () => {
    const seeds = Array.from({ length: 2000 }, () => crypto.randomUUID());
    const signatures = new Set(seeds.map(avatarSignature));
    expect(signatures.size).toBe(seeds.length);
  });
});
