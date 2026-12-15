import { QueryClient } from "@tanstack/react-query";
import { createMemoryHistory, createRouter } from "@tanstack/react-router";
import { describe, expect, it, vi } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Rule: only people with an account can get in.
describe("Panel access", () => {
  it.each(["/dashboard", "/membros", "/financeiro"])(
    "sends a signed-out visitor from %s to the login",
    async (path) => {
      vi.spyOn(console, "error").mockImplementation(() => {});
      vi.stubGlobal(
        "fetch",
        vi.fn(() => Promise.reject(new Error("no server in tests"))),
      );
      const router = createRouter({
        routeTree,
        context: { queryClient: new QueryClient() },
        history: createMemoryHistory({ initialEntries: [path] }),
      });

      await router.load();

      expect(router.state.location.pathname).toBe("/");
    },
  );

  it("no longer offers a no-login preview of the panel", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const ids = router.matchRoutes("/dashboard-preview").map((m) => m.routeId as string);
    expect(ids.some((id) => id.includes("dashboard-preview"))).toBe(false);
  });
});
