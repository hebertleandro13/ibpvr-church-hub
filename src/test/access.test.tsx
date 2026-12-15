import { QueryClient } from "@tanstack/react-query";
import { createMemoryHistory, createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { decideAccess } from "@/lib/access";
import { routeTree } from "@/routeTree.gen";

const account = { id: "11111111-1111-1111-1111-111111111111", email: "pessoa@ibpvr.org.br" };

// Rule: the panel opens only for a valid sign-in whose profile exists and is active.
describe("Panel access", () => {
  it("lets in a person whose profile is active, with the name and role from the profile", () => {
    const decision = decideAccess(account, {
      full_name: "Maria Silva",
      system_role: "admin",
      active: true,
    });
    expect(decision).toEqual({
      allowed: true,
      user: { id: account.id, name: "Maria Silva", email: account.email, role: "admin" },
    });
  });

  it("blocks a person whose profile is inactive", () => {
    const decision = decideAccess(account, {
      full_name: "Maria Silva",
      system_role: "admin",
      active: false,
    });
    expect(decision).toEqual({ allowed: false, reason: "inativo" });
  });

  it("blocks a person who has no profile", () => {
    expect(decideAccess(account, null)).toEqual({ allowed: false, reason: "sem-perfil" });
  });

  it.each(["/dashboard", "/membros", "/financeiro"])(
    "sends a signed-out visitor from %s to the login",
    async (path) => {
      const router = createRouter({
        routeTree,
        context: { queryClient: new QueryClient() },
        history: createMemoryHistory({ initialEntries: [path] }),
      });

      await router.load();

      expect(router.state.location.pathname).toBe("/");
    },
  );
});
