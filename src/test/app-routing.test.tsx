import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("keeps the dashboard and profile pages behind the members-only gate", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    for (const path of ["/dashboard", "/profile", "/members/3f0b6c1e-8a55-4f0e-9a51-2d6f2f6f9b10"]) {
      const ids = router.matchRoutes(path).map((match) => match.routeId as string);
      expect(ids).toContain("/_authenticated");
    }
  });

  it("leaves home and about open to everybody", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    for (const path of ["/", "/about"]) {
      const ids = router.matchRoutes(path).map((match) => match.routeId as string);
      expect(ids).not.toContain("/_authenticated");
      expect(ids.at(-1)).not.toBe(rootRouteId);
    }
  });
});
