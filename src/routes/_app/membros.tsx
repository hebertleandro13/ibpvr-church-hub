import { createFileRoute } from "@tanstack/react-router";
import ModulePage from "@/modules/membros";

export const Route = createFileRoute("/_app/membros")({
  head: () => ({
    meta: [
      { title: "Membros — IBPVR" },
      { name: "description", content: "Cadastro completo da membresia da igreja." },
      { property: "og:title", content: "Membros — IBPVR" },
      { property: "og:description", content: "Cadastro completo da membresia da igreja." },
    ],
  }),
  component: ModulePage,
});
