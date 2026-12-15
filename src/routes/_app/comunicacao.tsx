import { createFileRoute } from "@tanstack/react-router";
import ModulePage from "@/modules/comunicacao";

export const Route = createFileRoute("/_app/comunicacao")({
  head: () => ({
    meta: [
      { title: "Comunicação — IBPVR" },
      { name: "description", content: "Avisos, e-mails e mensagens." },
      { property: "og:title", content: "Comunicação — IBPVR" },
      { property: "og:description", content: "Avisos, e-mails e mensagens." },
    ],
  }),
  component: ModulePage,
});
