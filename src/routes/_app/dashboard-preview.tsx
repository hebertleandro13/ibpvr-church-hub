import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import Dashboard from "@/modules/Dashboard";
import { PREVIEW_USER, useSession } from "@/lib/session";

// Carried over from the original app: shows the panel without login.
export const Route = createFileRoute("/_app/dashboard-preview")({
  head: () => ({
    meta: [
      { title: "Visualização do painel — IBPVR" },
      { name: "description", content: "Visualização do painel administrativo da IBPVR." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Visualização do painel — IBPVR" },
      { property: "og:description", content: "Visualização do painel administrativo da IBPVR." },
    ],
  }),
  component: DashboardPreview,
});

function DashboardPreview() {
  const { user, login } = useSession();

  // Keep the preview user while browsing the modules from here.
  // Only once, so signing out from the preview is not undone.
  const started = useRef(false);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    if (!user) login(PREVIEW_USER);
  }, [user, login]);

  return <Dashboard user={user ?? PREVIEW_USER} />;
}
