import { Outlet, createFileRoute, redirect, useRouter } from "@tanstack/react-router";
import { useEffect } from "react";
import AppShell from "@/modules/AppShell";
import { loadAccess, onSignedOut, signOut } from "@/lib/session";

export const Route = createFileRoute("/_app")({
  // The sign-in is kept in the browser, so the panel is checked and rendered there.
  ssr: false,
  // Only a signed-in person with an active profile reaches the panel and its modules.
  beforeLoad: async () => {
    const access = await loadAccess();
    if (access.status === "ok") return { user: access.user };
    if (access.status === "blocked") {
      await signOut();
      throw redirect({ to: "/", search: { bloqueio: access.reason } });
    }
    if (access.status === "error") throw redirect({ to: "/", search: { erro: "1" } });
    throw redirect({ to: "/" });
  },
  component: AppLayout,
});

function AppLayout() {
  const { user } = Route.useRouteContext();
  const router = useRouter();

  // Leave the panel when the sign-in ends, here or in another tab.
  useEffect(() => onSignedOut(() => void router.invalidate()), [router]);

  return (
    <AppShell user={user}>
      <Outlet />
    </AppShell>
  );
}
