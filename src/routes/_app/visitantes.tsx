import { createFileRoute } from "@tanstack/react-router";
import ModulePage from "@/modules/visitantes";

export const Route = createFileRoute("/_app/visitantes")({
  head: () => ({
    meta: [
      { title: "Visitantes — IBPVR" },
      { name: "description", content: "Acompanhe e integre novos visitantes." },
      { property: "og:title", content: "Visitantes — IBPVR" },
      { property: "og:description", content: "Acompanhe e integre novos visitantes." },
    ],
  }),
  component: ModulePage,
});
