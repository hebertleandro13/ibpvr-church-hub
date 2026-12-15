import { createFileRoute } from "@tanstack/react-router";
import ModulePage from "@/modules/presenca";

export const Route = createFileRoute("/_app/presenca")({
  head: () => ({
    meta: [
      { title: "Presença — IBPVR" },
      { name: "description", content: "Registro de presença nos cultos." },
      { property: "og:title", content: "Presença — IBPVR" },
      { property: "og:description", content: "Registro de presença nos cultos." },
    ],
  }),
  component: ModulePage,
});
