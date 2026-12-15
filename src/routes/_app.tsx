import { Outlet, createFileRoute, redirect } from "@tanstack/react-router";
import AppShell from "@/modules/AppShell";
import { useSession } from "@/lib/session";

export const Route = createFileRoute("/_app")({
  // Only signed-in people reach the panel and its modules.
  beforeLoad: ({ context }) => {
    if (!context.session) throw redirect({ to: "/" });
  },
  component: AppLayout,
});

function AppLayout() {
  const { user } = useSession();
  if (!user) return null;

  return (
    <AppShell user={user}>
      <Outlet />
    </AppShell>
  );
}
