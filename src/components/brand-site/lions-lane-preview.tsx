import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import campaignImage from "@/assets/lions-lane-campaign.jpg";
import { Button } from "@/components/ui/button";

const categoryPreviews = [
  { number: "01", name: "Bags & carry", note: "For the everyday" },
  { number: "02", name: "Wallets & small goods", note: "Considered essentials" },
  { number: "03", name: "Belts", note: "A finishing touch" },
  { number: "04", name: "Travel essentials", note: "Made to move" },
];

export function LionsLanePreview() {
  return (
    <main className="bg-background text-foreground">
      <section
        aria-labelledby="campaign-title"
        className="campaign-hero relative isolate flex flex-col overflow-hidden bg-hero-ink text-hero-foreground"
      >
        <img
          src={campaignImage}
          alt="A woman carrying a cognac leather tote through the city"
          width={1600}
          height={1200}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-[82%_center] md:object-[64%_20%]"
        />
        <div aria-hidden="true" className="campaign-shade absolute inset-0" />

        <header className="relative z-10 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-6 border-b border-hero-foreground/25 px-page py-5">
          <Link
            to="/"
            aria-label="LIONS LANE home"
            className="flex min-w-0 flex-col text-hero-foreground no-underline"
          >
            <span className="truncate font-display text-2xl font-medium leading-none">
              LIONS LANE
            </span>
            <span className="mt-1 text-[0.62rem] uppercase">Leather goods</span>
          </Link>
          <nav aria-label="Main navigation" className="flex items-center">
            <Link
              to="/"
              hash="collections"
              className="inline-flex shrink-0 items-center gap-2 text-sm text-hero-foreground transition-opacity hover:opacity-75"
            >
              Collection <ArrowUpRight aria-hidden="true" size={15} />
            </Link>
          </nav>
        </header>

        <div className="relative z-10 mx-auto flex w-full max-w-content flex-1 items-center px-page py-14 md:py-18">
          <div className="editorial-enter max-w-2xl">
            <p className="mb-5 text-xs font-semibold uppercase">
              A study in craft &amp; character
            </p>
            <h1
              id="campaign-title"
              className="max-w-[13ch] text-5xl font-medium leading-[0.96] sm:text-6xl lg:text-7xl"
            >
              <span className="block">Made to carry.</span>
              <span className="block">Built to last.</span>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-hero-foreground/90 sm:text-lg">
              A considered collection of leather essentials for wherever the day leads.
            </p>
            <Button asChild variant="hero" size="hero" className="mt-8">
              <Link to="/" hash="collections">
                Discover the collection <ArrowUpRight aria-hidden="true" size={15} />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section
        id="collections"
        aria-labelledby="collections-title"
        className="px-page py-section"
      >
        <div className="mx-auto max-w-content">
          <div className="mb-10 text-center sm:mb-14">
            <p className="mb-3 text-xs font-semibold uppercase text-cognac">
              Explore our collections
            </p>
            <h2
              id="collections-title"
              className="text-4xl font-medium leading-tight sm:text-5xl"
            >
              Find your perfect companion.
            </h2>
          </div>
          <ul className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 xl:grid-cols-4">
            {categoryPreviews.map((category) => (
              <li key={category.number} className="border-t border-border pt-5">
                <p className="mb-4 text-xs text-muted-foreground">{category.number}</p>
                <h3 className="text-2xl font-medium leading-tight">{category.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{category.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}