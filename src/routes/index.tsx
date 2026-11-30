import { createFileRoute } from "@tanstack/react-router";

import { LionsLanePreview } from "@/components/brand-site/lions-lane-preview";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LIONS LANE | Made to carry. Built to last." },
      {
        name: "description",
        content:
          "Explore the LIONS LANE collection of considered leather essentials, craftsmanship, and timeless style.",
      },
      { property: "og:title", content: "LIONS LANE | Made to carry. Built to last." },
      {
        property: "og:description",
        content:
          "A considered collection of leather essentials, crafted with character for wherever the day leads.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LionsLanePreview,
});
