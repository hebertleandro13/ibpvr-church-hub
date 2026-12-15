import { createFileRoute } from "@tanstack/react-router";
import Dashboard from "@/modules/Dashboard";
import { useCurrentUser } from "@/lib/session";

export const Route = createFileRoute("/_app/dashboard")({
  head: () => ({
    meta: [
      { title: "Painel administrativo — IBPVR" },
      { name: "description", content: "Resumo geral da igreja e acesso aos módulos do sistema." },
      { property: "og:title", content: "Painel administrativo — IBPVR" },
      {
        property: "og:description",
        content: "Resumo geral da igreja e acesso aos módulos do sistema.",
      },
    ],
  }),
  component: DashboardRoute,
});

function DashboardRoute() {
  return <Dashboard user={useCurrentUser()} />;
}
