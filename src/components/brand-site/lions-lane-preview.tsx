import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Gem,
  Infinity,
  Menu,
  ShieldCheck,
  X,
} from "lucide-react";

import beltImage from "@/assets/lions-lane-belt.jpg";
import campaignImage from "@/assets/lions-lane-campaign.jpg";
import craftsmanshipImage from "@/assets/lions-lane-craftsmanship.jpg";
import toteImage from "@/assets/lions-lane-tote.jpg";
import walletImage from "@/assets/lions-lane-wallet.jpg";
import weekenderImage from "@/assets/lions-lane-weekender.jpg";
import lifestyleImage from "@/assets/lions-lane-lifestyle.jpg";
import { Button } from "@/components/ui/button";

const navigation = [
  { label: "Collections", hash: "collections" },
  { label: "Our craft", hash: "craft" },
  { label: "Journal", hash: "lifestyle" },
  { label: "Contact", hash: "contact" },
];

const qualityNotes = [
  { label: "Considered quality", icon: Gem },
  { label: "Timeless by design", icon: Infinity },
  { label: "Made to accompany", icon: ShieldCheck },
];

const categoryPreviews = [
  {
    number: "01",
    name: "Bags & carry",
    note: "For the everyday",
    image: toteImage,
    alt: "Cognac leather tote in warm natural light",
  },
  {
    number: "02",
    name: "Wallets & small goods",
    note: "Considered essentials",
    image: walletImage,
    alt: "Chestnut leather wallet and card case",
  },
  {
    number: "03",
    name: "Belts",
    note: "A finishing touch",
    image: beltImage,
    alt: "Dark brown leather belt with a brass buckle",
  },
  {
    number: "04",
    name: "Travel essentials",
    note: "Made to move",
    image: weekenderImage,
    alt: "Cognac leather weekender bag on a wooden bench",
  },
];

const featuredPieces = [
  {
    name: "The Everyday Tote",
    detail: "A little room for everything",
    image: toteImage,
    alt: "The Everyday Tote in cognac leather",
  },
  {
    name: "The Classic Wallet",
    detail: "Small essentials, thoughtfully kept",
    image: walletImage,
    alt: "The Classic Wallet in chestnut leather",
  },
  {
    name: "The Heritage Belt",
    detail: "A considered finishing touch",
    image: beltImage,
    alt: "The Heritage Belt in dark brown leather",
  },
  {
    name: "The Weekender",
    detail: "For days beyond the usual",
    image: weekenderImage,
    alt: "The Weekender in cognac leather",
  },
];

function BrandSignature({ footer = false }: { footer?: boolean }) {
  return (
    <Link
      to="/"
      aria-label="LIONS LANE home"
      className={`inline-flex items-center gap-3 no-underline ${footer ? "text-foreground" : "text-hero-foreground"}`}
    >
      <span
        aria-hidden="true"
        className="flex size-10 shrink-0 items-center justify-center rounded-full border border-current/60"
      >
        <Gem size={18} strokeWidth={1.35} />
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="font-display text-2xl font-medium leading-none">LIONS LANE</span>
        <span className="mt-1 text-[0.62rem] uppercase">Leather goods</span>
      </span>
    </Link>
  );
}

export function LionsLanePreview() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubscribed(true);
  }

  return (
    <main id="top" className="bg-background text-foreground">
      <p className="bg-hero-ink px-page py-2 text-center text-[0.65rem] uppercase text-hero-foreground sm:text-xs">
        Timeless quality. Lasting style.
      </p>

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
          className="absolute inset-0 h-full w-full object-cover object-[78%_center] md:object-[64%_20%]"
        />
        <div aria-hidden="true" className="campaign-shade absolute inset-0" />

        <header className="relative z-10 border-b border-hero-foreground/25 px-page py-4">
          <div className="flex items-center justify-between gap-5">
            <BrandSignature />
            <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
              {navigation.map((item) => (
                <Link
                  key={item.hash}
                  to="/"
                  hash={item.hash}
                  className="inline-flex items-center gap-1 text-sm text-hero-foreground no-underline transition-opacity hover:opacity-75"
                >
                  {item.label}
                  {item.label === "Collections" ? (
                    <ArrowUpRight aria-hidden="true" size={13} />
                  ) : null}
                </Link>
              ))}
            </nav>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((open) => !open)}
              className="text-hero-foreground hover:bg-hero-surface/10 hover:text-hero-foreground md:hidden"
            >
              {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </Button>
          </div>
          {menuOpen ? (
            <nav
              id="mobile-navigation"
              aria-label="Mobile navigation"
              className="absolute inset-x-0 top-full z-30 grid gap-1 border-b border-border bg-background px-page py-3 text-foreground shadow-sm md:hidden"
            >
              {navigation.map((item) => (
                <Link
                  key={item.hash}
                  to="/"
                  hash={item.hash}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-11 items-center justify-between border-b border-border py-2 text-sm text-foreground no-underline last:border-b-0"
                >
                  {item.label}
                  <ArrowUpRight aria-hidden="true" size={15} />
                </Link>
              ))}
            </nav>
          ) : null}
        </header>

        <div className="relative z-10 mx-auto flex w-full max-w-content flex-1 items-center px-page py-8 sm:py-12">
          <div className="editorial-enter max-w-2xl">
            <p className="mb-4 text-xs font-semibold uppercase">A study in craft &amp; character</p>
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
            <Button asChild variant="hero" size="hero" className="mt-7">
              <Link to="/" hash="collections">
                Discover the collection <ArrowUpRight aria-hidden="true" size={15} />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section aria-label="Our point of view" className="bg-hero-ink text-hero-foreground">
        <ul className="mx-auto grid max-w-content grid-cols-3 divide-x divide-hero-foreground/25 px-page py-4 sm:py-5">
          {qualityNotes.map(({ label, icon: Icon }) => (
            <li key={label} className="flex min-h-11 items-center justify-center gap-2 px-2 text-center sm:gap-3 sm:px-4">
              <Icon aria-hidden="true" className="hidden shrink-0 sm:block" size={21} strokeWidth={1.4} />
              <span className="text-[0.68rem] leading-snug sm:text-sm">{label}</span>
            </li>
          ))}
        </ul>
      </section>

      <section id="collections" aria-labelledby="collections-title" className="px-page py-12 md:py-section">
        <div className="mx-auto max-w-content">
          <div className="mb-8 text-center sm:mb-12">
            <p className="mb-2 text-xs font-semibold uppercase text-cognac">Explore our collections</p>
            <h2 id="collections-title" className="text-4xl font-medium leading-tight sm:text-5xl">
              Find your perfect companion.
            </h2>
          </div>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-7 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-5">
            {categoryPreviews.map((category) => (
              <li key={category.number} className="min-w-0">
                <Link
                  to="/"
                  hash="featured"
                  aria-label={`Explore ${category.name}`}
                  className="group block text-foreground no-underline"
                >
                  <span className="relative block aspect-[0.94] overflow-hidden bg-secondary">
                    <img
                      src={category.image}
                      alt={category.alt}
                      width={960}
                      height={960}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.035]"
                    />
                    <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-hero-ink/65 to-transparent" />
                    <span className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2 text-hero-foreground sm:bottom-4 sm:left-4 sm:right-4">
                      <span className="font-display text-lg leading-tight sm:text-2xl">{category.name}</span>
                      <ArrowUpRight aria-hidden="true" className="mb-1 shrink-0" size={16} />
                    </span>
                  </span>
                  <span className="mt-3 flex items-center justify-between gap-3 border-b border-border pb-3 text-sm">
                    <span className="min-w-0 truncate text-muted-foreground">{category.note}</span>
                    <span className="shrink-0 text-xs text-cognac">{category.number}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="craft" aria-labelledby="craft-title" className="bg-hero-ink text-hero-foreground">
        <div className="grid md:grid-cols-2">
          <div className="relative min-h-64 overflow-hidden md:min-h-[31rem]">
            <img
              src={craftsmanshipImage}
              alt="An artisan hand-stitching a leather bag at a workshop bench"
              width={1600}
              height={1104}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-[38%_center]"
            />
          </div>
          <div className="flex items-center px-page py-12 sm:py-16 lg:px-16">
            <div className="max-w-xl">
              <p className="mb-3 text-xs font-semibold uppercase text-hero-foreground/75">The details matter</p>
              <h2 id="craft-title" className="max-w-[12ch] text-4xl font-medium leading-tight sm:text-5xl">
                Craftsmanship in every detail.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-hero-foreground/85 sm:text-base">
                Thoughtful materials. A patient hand. Design that feels at home, wherever you take it.
              </p>
              <Button asChild variant="hero" size="hero" className="mt-7">
                <Link to="/" hash="lifestyle">
                  Discover our story <ArrowUpRight aria-hidden="true" size={15} />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="featured" aria-labelledby="featured-title" className="px-page py-12 md:py-section">
        <div className="mx-auto max-w-content">
          <div className="mb-8 text-center sm:mb-12">
            <p className="mb-2 text-xs font-semibold uppercase text-cognac">Featured pieces</p>
            <h2 id="featured-title" className="text-4xl font-medium leading-tight sm:text-5xl">
              Timeless essentials.
            </h2>
          </div>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8">
            {featuredPieces.map((piece, index) => (
              <li key={piece.name} className="min-w-0">
                <Link
                  to="/"
                  hash="newsletter"
                  aria-label={`Learn about ${piece.name}`}
                  className="group block text-foreground no-underline"
                >
                  <span className="block aspect-[0.88] overflow-hidden bg-secondary">
                    <img
                      src={piece.image}
                      alt={piece.alt}
                      width={960}
                      height={960}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.035]"
                    />
                  </span>
                  <span className="mt-4 block text-center">
                    <span className="block text-xs text-muted-foreground">0{index + 1}</span>
                    <span className="mt-1 block font-display text-xl leading-tight sm:text-2xl">{piece.name}</span>
                    <span className="mt-1 block text-xs text-muted-foreground sm:text-sm">{piece.detail}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-9 flex justify-center">
            <Button asChild variant="outline" className="rounded-none border-primary px-6">
              <Link to="/" hash="collections">
                Explore the collections <ArrowRight aria-hidden="true" size={15} />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section id="lifestyle" aria-labelledby="lifestyle-title" className="relative isolate flex min-h-[27rem] items-center overflow-hidden bg-hero-ink text-hero-foreground sm:min-h-[31rem]">
        <img
          src={lifestyleImage}
          alt="A traveler carrying a cognac leather weekender through a sunlit Cape Town street"
          width={1600}
          height={912}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-[68%_center]"
        />
        <div aria-hidden="true" className="campaign-shade absolute inset-0" />
        <div className="relative z-10 mx-auto w-full max-w-content px-page py-12">
          <div className="max-w-xl">
            <p className="mb-3 text-xs font-semibold uppercase text-hero-foreground/80">Beyond the everyday</p>
            <h2 id="lifestyle-title" className="max-w-[13ch] text-4xl font-medium leading-tight sm:text-5xl">
              Carry your own story.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-hero-foreground/90 sm:text-base">
              From daily routines to journeys worth remembering, the right piece becomes part of the experience.
            </p>
            <Button asChild variant="hero" size="hero" className="mt-7">
              <Link to="/" hash="featured">
                Explore the edit <ArrowUpRight aria-hidden="true" size={15} />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section id="newsletter" aria-labelledby="newsletter-title" className="relative isolate overflow-hidden bg-hero-ink text-hero-foreground">
        <img
          src={craftsmanshipImage}
          alt=""
          aria-hidden="true"
          width={1600}
          height={1104}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-[35%_center] opacity-30"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-hero-ink/75" />
        <div className="relative z-10 mx-auto grid max-w-content gap-7 px-page py-10 md:grid-cols-[minmax(0,1fr)_minmax(18rem,0.9fr)] md:items-center md:gap-12 md:py-14">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase text-hero-foreground/75">Join our journey</p>
            <h2 id="newsletter-title" className="font-display text-3xl font-medium leading-tight sm:text-4xl">
              A note from LIONS LANE.
            </h2>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-hero-foreground/85">
              New collections, considered details, and stories from the road.
            </p>
          </div>
          <form onSubmit={handleSubscribe} className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <div className="min-w-0 flex-1">
              <label htmlFor="newsletter-email" className="mb-2 block text-xs text-hero-foreground/85">
                Your email address
              </label>
              <input
                id="newsletter-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="name@example.com"
                disabled={subscribed}
                className="h-12 w-full rounded-none border border-hero-foreground/50 bg-hero-ink/40 px-4 text-sm text-hero-foreground placeholder:text-hero-foreground/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-60"
              />
            </div>
            <Button type="submit" variant="hero" size="hero" disabled={subscribed} className="shrink-0">
              {subscribed ? "Thank you" : "Join us"}
              {subscribed ? <Gem aria-hidden="true" size={15} /> : <ArrowRight aria-hidden="true" size={15} />}
            </Button>
            <p aria-live="polite" className="basis-full text-sm text-hero-foreground/85 sm:absolute sm:mt-16">
              {subscribed ? "Thank you for your interest." : ""}
            </p>
          </form>
        </div>
      </section>

      <footer id="contact" className="bg-background px-page text-foreground">
        <div className="mx-auto grid max-w-content gap-10 border-b border-border py-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr] lg:gap-12">
          <div className="max-w-xs">
            <BrandSignature footer />
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Timeless pieces for wherever life leads.
            </p>
          </div>
          <div>
            <h2 className="mb-4 text-xs font-semibold uppercase">Explore</h2>
            <ul className="grid gap-3 text-sm text-muted-foreground">
              <li><Link to="/" hash="top" className="hover:text-foreground">Home</Link></li>
              <li><Link to="/" hash="collections" className="hover:text-foreground">Collections</Link></li>
              <li><Link to="/" hash="craft" className="hover:text-foreground">Our craft</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="mb-4 text-xs font-semibold uppercase">The collection</h2>
            <ul className="grid gap-3 text-sm text-muted-foreground">
              {categoryPreviews.map((category) => (
                <li key={category.number}>
                  <Link to="/" hash="collections" className="hover:text-foreground">{category.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-4 text-xs font-semibold uppercase">Stay connected</h2>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              A little inspiration for the road ahead.
            </p>
            <Link
              to="/"
              hash="newsletter"
              className="mt-4 inline-flex items-center gap-2 text-sm text-foreground underline underline-offset-4"
            >
              Join our journey <ArrowUpRight aria-hidden="true" size={14} />
            </Link>
          </div>
        </div>
        <div className="mx-auto flex max-w-content flex-col gap-3 py-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 LIONS LANE. All rights reserved.</p>
          <Link to="/" hash="top" className="inline-flex items-center gap-2 text-foreground no-underline">
            Back to top <ArrowUpRight aria-hidden="true" size={13} />
          </Link>
        </div>
      </footer>
    </main>
  );
}