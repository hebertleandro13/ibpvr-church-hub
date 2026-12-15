import { createFileRoute } from "@tanstack/react-router";
import LoginPage from "@/modules/LoginPage";
import { isAccessBlock, type AccessBlock } from "@/lib/access";

interface LoginSearch {
  bloqueio?: AccessBlock;
  erro?: string;
}

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): LoginSearch => ({
    ...(isAccessBlock(search["bloqueio"]) ? { bloqueio: search["bloqueio"] } : {}),
    ...(search["erro"] !== undefined ? { erro: "1" } : {}),
  }),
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
  const { bloqueio, erro } = Route.useSearch();
  return <LoginPage blocked={bloqueio} failedToLoad={Boolean(erro)} />;
}
