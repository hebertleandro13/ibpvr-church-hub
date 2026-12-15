import { createFileRoute } from "@tanstack/react-router";
import ModulePage from "@/modules/escalas";

export const Route = createFileRoute("/_app/escalas")({
  head: () => ({
    meta: [
      { title: "Escalas — IBPVR" },
      { name: "description", content: "Escala de voluntários por serviço." },
      { property: "og:title", content: "Escalas — IBPVR" },
      { property: "og:description", content: "Escala de voluntários por serviço." },
    ],
  }),
  component: ModulePage,
});
