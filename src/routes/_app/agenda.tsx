import { createFileRoute } from "@tanstack/react-router";
import ModulePage from "@/modules/agenda";

export const Route = createFileRoute("/_app/agenda")({
  head: () => ({
    meta: [
      { title: "Agenda — IBPVR" },
      { name: "description", content: "Eventos e compromissos da igreja." },
      { property: "og:title", content: "Agenda — IBPVR" },
      { property: "og:description", content: "Eventos e compromissos da igreja." },
    ],
  }),
  component: ModulePage,
});
