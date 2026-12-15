import { createFileRoute, redirect } from "@tanstack/react-router";
import LoginPage from "@/modules/LoginPage";

interface LoginSearch {
  error?: string;
  error_description?: string;
}

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): LoginSearch => ({
    ...(typeof search["error"] === "string" ? { error: search["error"] } : {}),
    ...(typeof search["error_description"] === "string"
      ? { error_description: search["error_description"] }
      : {}),
  }),
  beforeLoad: ({ context }) => {
    if (context.session) throw redirect({ to: "/dashboard" });
  },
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
  const { error, error_description } = Route.useSearch();
  return <LoginPage failed={Boolean(error)} failureDetail={error_description} />;
}
