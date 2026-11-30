import { createFileRoute } from "@tanstack/react-router";

import { Hero } from "@/components/brand-site/hero";
import {
  BrandIntro,
  CampaignStory,
  CarriedStory,
  CollectionsIndex,
  CraftSplit,
  FeaturedBags,
} from "@/components/brand-site/home-sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LIONS LANE | Leather bags, made to be carried" },
      {
        name: "description",
        content:
          "Lions Lane leather bags and small goods: totes, crossbody bags, backpacks, shoulder bags and suede pouches.",
      },
      { property: "og:title", content: "LIONS LANE | Leather bags, made to be carried" },
      {
        property: "og:description",
        content: "A considered range of leather bags and small goods.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <Hero />
      <BrandIntro />
      <FeaturedBags />
      <CollectionsIndex />
      <CraftSplit />
      <CampaignStory />
      <CarriedStory />
    </>
  );
}
