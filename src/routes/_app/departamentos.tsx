import { createFileRoute } from "@tanstack/react-router";
import ModulePage from "@/modules/departamentos";

export const Route = createFileRoute("/_app/departamentos")({
  head: () => ({
    meta: [
      { title: "Departamentos — IBPVR" },
      { name: "description", content: "Grupos e organizações internas." },
      { property: "og:title", content: "Departamentos — IBPVR" },
      { property: "og:description", content: "Grupos e organizações internas." },
    ],
  }),
  component: ModulePage,
});
