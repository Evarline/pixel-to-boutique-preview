import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";

import { Reveal } from "@/components/brand-site/reveal";
import { ProductCard } from "@/components/brand-site/product-card";
import { getProduct, productsOfType, type ProductType } from "@/data/products";
import workshopPoster from "@/assets/products/workshop-poster.webp";
import pebbledWorkshop from "@/assets/products/pebbled-workshop.webp";
import cognacSofa from "@/assets/products/cognac-tote-sofa.webp";
import camStyled from "@/assets/products/camera-styled.webp";
import xbFront from "@/assets/products/crossbody-front.webp";
import camFront from "@/assets/products/camera-front.webp";
import womanCarrying from "@/assets/lions-lane-campaign.jpg";
import manCarrying from "@/assets/lions-lane-lifestyle.jpg";
import { cn } from "@/lib/utils";

const need = (slug: string) => {
  const p = getProduct(slug);
  if (!p) throw new Error(`Missing product ${slug}`);
  return p;
};

/* ------------------------------------------------------------------ Introduction */
export function BrandIntro() {
  return (
    <section
      aria-labelledby="intro-title"
      className="mx-auto max-w-content px-(--spacing-page) py-(--spacing-section) md:py-40"
    >
      <div className="grid gap-10 md:grid-cols-12">
        <Reveal className="md:col-span-3">
          <p className="eyebrow text-cognac">The house</p>
        </Reveal>
        <div className="md:col-span-8 md:col-start-5">
          <Reveal>
            <h2 id="intro-title" className="display text-[clamp(2.4rem,5vw,4.8rem)]">
              Lions Lane makes leather bags and small goods, designed to be used every day and to
              look better for it.
            </h2>
          </Reveal>
          <Reveal delay={150}>
            <p className="mt-10 max-w-lg text-base leading-relaxed text-muted-foreground">
              Soft slouch shapes, structured totes, compact crossbody bags. A small range, shown
              honestly.
            </p>
            <p className="mt-4 text-xs text-muted-foreground/70">
              Provisional copy — brand story to be supplied.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Featured bags */
export function FeaturedBags() {
  const tote = need("buckled-cognac-briefcase-tote");
  const hobo = need("slouch-hobo-shoulder-bag");
  const rest = [
    "structured-commuter-backpack",
    "double-zip-camera-bag",
    "turn-lock-crossbody",
    "pebbled-everyday-tote",
  ].map(need);

  return (
    <section aria-labelledby="bags-title" className="pb-(--spacing-section)">
      <div className="mx-auto max-w-content px-(--spacing-page)">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow text-cognac">Featured bags</p>
            <h2 id="bags-title" className="display mt-5 text-[clamp(2.6rem,5.5vw,5.5rem)]">
              The bag collection
            </h2>
          </div>
          <Link
            to="/collections"
            search={{ show: "bags" }}
            className="eyebrow link-line group inline-flex items-center gap-3"
          >
            All bags{" "}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>

        <div className="mt-16 grid gap-x-8 gap-y-20 md:grid-cols-12 lg:mt-24">
          <Reveal mask className="md:col-span-6 lg:col-span-7">
            <ProductCard product={tote} size="lg" aspect="aspect-[10/11]" image={tote.images[0]!} />
          </Reveal>
          <Reveal
            className="md:col-span-5 md:col-start-8 md:mt-32 lg:col-span-4 lg:col-start-9 lg:mt-44"
            delay={150}
          >
            <ProductCard
              product={hobo}
              size="md"
              aspect="aspect-[5/7]"
              image={hobo.images[0]!}
              objectPosition="50% 40%"
            />
          </Reveal>
        </div>

        <div className="mt-24 grid grid-cols-2 gap-x-5 gap-y-16 lg:mt-32 lg:grid-cols-4 lg:gap-x-8">
          {rest.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 120} className={cn(i % 2 === 1 && "lg:mt-20")}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
        <p className="mt-12 text-xs text-muted-foreground">Prices are placeholder demo content.</p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Collections */
const collectionRows: { type: ProductType; show: string; blurb: string }[] = [
  { type: "Totes", show: "totes", blurb: "Open, carry-all shapes" },
  { type: "Crossbody", show: "crossbody", blurb: "Compact, worn across the body" },
  { type: "Shoulder bags", show: "shoulder", blurb: "Soft and slouched" },
  { type: "Backpacks", show: "backpacks", blurb: "Structured for the commute" },
  { type: "Pouches", show: "pouches", blurb: "Small goods, in suede" },
];

export function CollectionsIndex() {
  const [active, setActive] = useState(0);
  const preview = productsOfType(collectionRows[active]!.type)[0]!;

  return (
    <section aria-labelledby="collections-title" className="bg-secondary/60 py-(--spacing-section)">
      <div className="mx-auto grid max-w-content gap-14 px-(--spacing-page) lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow text-cognac">Collections</p>
            <h2 id="collections-title" className="display mt-5 text-[clamp(2.6rem,5vw,5rem)]">
              The range
            </h2>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Bags lead the range. Small goods follow.
            </p>
          </Reveal>
          <div
            className="relative mt-12 hidden aspect-[4/5] max-w-sm overflow-hidden bg-sand lg:block"
            aria-hidden
          >
            {collectionRows.map((row, i) => {
              const p = productsOfType(row.type)[0]!;
              return (
                <img
                  key={row.type}
                  src={p.card.src}
                  alt=""
                  loading="lazy"
                  className={cn(
                    "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
                    i === active ? "opacity-100" : "opacity-0",
                  )}
                />
              );
            })}
          </div>
          <span className="sr-only">{preview.name}</span>
        </div>

        <ul className="lg:col-span-7">
          {collectionRows.map((row, i) => {
            const n = productsOfType(row.type).length;
            return (
              <li key={row.type} className="border-t border-foreground/15 last:border-b">
                <Link
                  to="/collections"
                  search={{ show: row.show }}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group flex items-baseline gap-6 py-7 md:py-9"
                >
                  <span className="eyebrow w-8 text-muted-foreground">0{i + 1}</span>
                  <span className="flex-1">
                    <span
                      className={cn(
                        "block font-display leading-none transition-transform duration-500 group-hover:translate-x-3",
                        i < 4
                          ? "text-[clamp(2.4rem,5vw,4.6rem)]"
                          : "text-[clamp(1.8rem,3.4vw,3rem)]",
                      )}
                    >
                      {row.type}
                    </span>
                    <span className="mt-3 block text-sm text-muted-foreground">{row.blurb}</span>
                  </span>
                  <span className="eyebrow hidden text-muted-foreground sm:block">
                    {n} {n === 1 ? "piece" : "pieces"}
                  </span>
                  <ArrowUpRight
                    className="h-5 w-5 shrink-0 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
                    strokeWidth={1.5}
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Workshop video */
export function WorkshopVideo({ className }: { className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    ref.current
      ?.play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false));
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused)
      v.play()
        .then(() => setPlaying(true))
        .catch(() => undefined);
    else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <figure className={cn("relative aspect-square overflow-hidden bg-espresso", className)}>
      {failed ? (
        <img
          src={workshopPoster}
          alt="Suede pouches stacked on the Lions Lane workshop bench"
          className="h-full w-full object-cover"
        />
      ) : (
        <video
          ref={ref}
          className="h-full w-full object-cover"
          poster={workshopPoster}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Footage of suede pouches on the Lions Lane workshop bench"
          onError={() => setFailed(true)}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        >
          <source src="/media/workshop.mp4" type="video/mp4" />
        </video>
      )}
      {!failed && (
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause workshop video" : "Play workshop video"}
          className="absolute bottom-4 left-4 flex h-11 w-11 items-center justify-center bg-ivory/90 text-foreground transition-colors hover:bg-ivory"
        >
          {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </button>
      )}
    </figure>
  );
}

/* ------------------------------------------------------------------ Craftsmanship */
export function CraftSplit() {
  return (
    <section aria-labelledby="craft-title" className="bg-espresso text-ivory">
      <div className="mx-auto grid max-w-content items-center gap-14 px-(--spacing-page) py-(--spacing-section) lg:grid-cols-12 lg:gap-8 lg:py-36">
        <Reveal mask className="lg:col-span-6">
          <div className="relative mx-auto max-w-[36rem] lg:ml-0">
            <WorkshopVideo />
            <div className="absolute -bottom-10 -right-4 hidden w-40 border-[6px] border-espresso sm:block md:-right-10 md:w-48">
              <img
                src={pebbledWorkshop}
                alt="Two finished leather totes on the workshop bench"
                loading="lazy"
                className="aspect-[3/4] w-full object-cover object-[50%_75%]"
              />
            </div>
          </div>
        </Reveal>
        <div className="lg:col-span-5 lg:col-start-8">
          <Reveal>
            <p className="eyebrow text-cognac">Craftsmanship</p>
            <h2 id="craft-title" className="display mt-6 text-[clamp(2.6rem,5vw,5rem)]">
              Made on <span className="italic text-cognac">the bench.</span>
            </h2>
            <p className="mt-8 max-w-md text-base leading-relaxed text-ivory/70">
              Real footage from the Lions Lane workshop — stacks of suede pouches, tools and
              materials within reach.
            </p>
            <p className="mt-4 text-xs text-ivory/40">
              Provisional copy — detailed process notes to be supplied.
            </p>
            <Link
              to="/craftsmanship"
              className="eyebrow link-line group mt-10 inline-flex items-center gap-3"
            >
              See the workshop{" "}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Editorial campaign */
export function CampaignStory() {
  return (
    <section
      aria-labelledby="campaign-title"
      className="overflow-hidden py-(--spacing-section) md:py-40"
    >
      <div className="mx-auto max-w-content px-(--spacing-page)">
        <Reveal>
          <p className="eyebrow text-cognac">The edit</p>
          <h2 id="campaign-title" className="display mt-6 max-w-4xl text-[clamp(3rem,8vw,8rem)]">
            Colour, <span className="italic text-cognac">carried.</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-12 items-start gap-x-4 gap-y-10 md:mt-24 md:gap-x-8">
          <Reveal mask className="col-span-12 md:col-span-7">
            <div className="aspect-[4/3] overflow-hidden bg-sand">
              <img
                src={cognacSofa}
                alt="Detail of the buckled handles on the cognac tote, on blue velvet"
                loading="lazy"
                className="h-full w-full scale-[1.45] object-cover object-[40%_22%]"
              />
            </div>
          </Reveal>
          <Reveal className="col-span-7 md:col-span-3 md:col-start-9 md:mt-32" delay={150}>
            <div className="aspect-[4/5] overflow-hidden bg-sand">
              <img
                src={camStyled}
                alt="The red double-zip camera bag beside a potted plant"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal className="col-span-12 md:col-span-4 md:col-start-2 md:-mt-16" delay={100}>
            <div className="aspect-[4/3] overflow-hidden bg-sand">
              <img
                src={xbFront}
                alt="The teal turn-lock crossbody on a marble surface"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal className="col-span-5 md:col-span-3 md:col-start-8" delay={150}>
            <div className="aspect-[4/3] overflow-hidden bg-sand">
              <img
                src={camFront}
                alt="The red double-zip camera bag, front view"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal className="col-span-12 md:col-span-3 md:col-start-10 md:-mt-8">
            <p className="max-w-[16rem] text-sm leading-relaxed text-muted-foreground">
              Imagery placeholder: product photography stands in until final campaign photographs
              are supplied.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ People carrying */
export function CarriedStory() {
  return (
    <section aria-labelledby="carried-title" className="bg-secondary/60 py-(--spacing-section)">
      <div className="mx-auto grid max-w-content items-end gap-12 px-(--spacing-page) md:grid-cols-12 md:gap-8">
        <Reveal mask className="md:col-span-6">
          <div className="aspect-[4/5] overflow-hidden bg-espresso md:aspect-[5/6]">
            <img
              src={womanCarrying}
              alt="A woman in a leather jacket carrying a tan leather tote on her shoulder"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-[75%_50%]"
            />
          </div>
        </Reveal>
        <div className="md:col-span-5 md:col-start-8">
          <Reveal>
            <p className="eyebrow text-cognac">In the city</p>
            <h2 id="carried-title" className="display mt-6 text-[clamp(2.6rem,5vw,5rem)]">
              Worn on the shoulder, <span className="italic text-cognac">every day.</span>
            </h2>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Leather that moves with you, from the morning commute to the weekend away.
            </p>
          </Reveal>
          <Reveal delay={150} className="mt-12">
            <div className="aspect-[3/2] w-4/5 overflow-hidden bg-espresso md:ml-auto">
              <img
                src={manCarrying}
                alt="A man in a blazer carrying a brown leather weekender bag"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-[60%_50%]"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
