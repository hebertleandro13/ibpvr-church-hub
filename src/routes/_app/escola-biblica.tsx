import { createFileRoute } from "@tanstack/react-router";
import ModulePage from "@/modules/escola-biblica";

export const Route = createFileRoute("/_app/escola-biblica")({
  head: () => ({
    meta: [
      { title: "Escola Bíblica — IBPVR" },
      { name: "description", content: "Turmas, professores e lições." },
      { property: "og:title", content: "Escola Bíblica — IBPVR" },
      { property: "og:description", content: "Turmas, professores e lições." },
    ],
  }),
  component: ModulePage,
});
