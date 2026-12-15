import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import LoginPage from "@/modules/LoginPage";
import { useSession } from "@/lib/session";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Entrar — IBPVR Gestão Eclesiástica" },
      {
        name: "description",
        content: "Acesse o painel de gestão da Igreja Batista Primitiva em Vila Rica.",
      },
      { property: "og:title", content: "Entrar — IBPVR Gestão Eclesiástica" },
      {
        property: "og:description",
        content: "Acesse o painel de gestão da Igreja Batista Primitiva em Vila Rica.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const { user, login } = useSession();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) navigate({ to: "/dashboard", replace: true });
  }, [user, navigate]);

  return <LoginPage onLogin={login} />;
}
