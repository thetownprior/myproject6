import { createFileRoute } from "@tanstack/react-router";
import { SableApp } from "@/components/sable-app";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return <SableApp />;
}
