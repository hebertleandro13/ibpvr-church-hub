import { createFileRoute } from "@tanstack/react-router";
import ModulePage from "@/modules/ministerios";

export const Route = createFileRoute("/_app/ministerios")({
  head: () => ({
    meta: [
      { title: "Ministérios — IBPVR" },
      { name: "description", content: "Louvor, diaconato, infantil e mais." },
      { property: "og:title", content: "Ministérios — IBPVR" },
      { property: "og:description", content: "Louvor, diaconato, infantil e mais." },
    ],
  }),
  component: ModulePage,
});
