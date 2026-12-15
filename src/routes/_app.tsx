import { Outlet, createFileRoute, useLocation, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import AppShell from "@/modules/AppShell";
import { PREVIEW_USER, useSession } from "@/lib/session";

export const Route = createFileRoute("/_app")({
  component: AppLayout,
});

function AppLayout() {
  const { user, logout } = useSession();
  const navigate = useNavigate();
  const pathname = useLocation({ select: (l) => l.pathname });
  const current = user ?? (pathname === "/dashboard-preview" ? PREVIEW_USER : null);

  useEffect(() => {
    if (!current) navigate({ to: "/", replace: true });
  }, [current, navigate]);

  if (!current) return null;

  return (
    <AppShell
      user={current}
      onLogout={() => {
        logout();
        navigate({ to: "/" });
      }}
    >
      <Outlet />
    </AppShell>
  );
}
