import { createFileRoute } from "@tanstack/react-router";
import Portfolio from "@/components/portfolio/Portfolio.jsx";

// Thin route file required by the router; all portfolio code lives in plain JSX.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Portfólio | Clara Cavalcante" },
      { name: "description", content: "Portfólio de Clara Cavalcante, desenvolvedora Full Stack." },
      { property: "og:title", content: "Portfólio | Clara Cavalcante" },
      { property: "og:description", content: "Portfólio de Clara Cavalcante, desenvolvedora Full Stack." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});
