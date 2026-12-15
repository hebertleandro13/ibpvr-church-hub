import { createFileRoute } from "@tanstack/react-router";
import ModulePage from "@/modules/financeiro";

export const Route = createFileRoute("/_app/financeiro")({
  head: () => ({
    meta: [
      { title: "Financeiro — IBPVR" },
      { name: "description", content: "Dízimos, ofertas e despesas." },
      { property: "og:title", content: "Financeiro — IBPVR" },
      { property: "og:description", content: "Dízimos, ofertas e despesas." },
    ],
  }),
  component: ModulePage,
});
