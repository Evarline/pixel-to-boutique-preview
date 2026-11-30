import { createFileRoute, Link } from "@tanstack/react-router";

import { PageIntro } from "@/components/brand-site/page-intro";
import { ProductCard } from "@/components/brand-site/product-card";
import { Reveal } from "@/components/brand-site/reveal";
import { PlaceholderPhoto } from "@/components/brand-site/placeholder-photo";
import { products, type Product } from "@/data/products";
import walletImg from "@/assets/placeholders/wallet.webp";
import beltImg from "@/assets/placeholders/belt.webp";
import travelImg from "@/assets/placeholders/travel.webp";
import handsImg from "@/assets/placeholders/hands-stitching.webp";
import { cn } from "@/lib/utils";

const filters = [
  { key: "all", label: "All", test: () => true },
  { key: "bags", label: "Bags", test: (p: Product) => p.category === "bags" },
  { key: "totes", label: "Totes", test: (p: Product) => p.type === "Totes" },
  { key: "crossbody", label: "Crossbody", test: (p: Product) => p.type === "Crossbody" },
  { key: "shoulder", label: "Shoulder", test: (p: Product) => p.type === "Shoulder bags" },
  { key: "backpacks", label: "Backpacks", test: (p: Product) => p.type === "Backpacks" },
  { key: "pouches", label: "Pouches", test: (p: Product) => p.type === "Pouches" },
];

export const Route = createFileRoute("/collections")({
  validateSearch: (s: Record<string, unknown>): { show?: string } => {
    const show = s["show"];
    return typeof show === "string" && filters.some((f) => f.key === show) ? { show } : {};
  },
  head: () => ({
    meta: [
      { title: "Collections | LIONS LANE" },
      { name: "description", content: "Browse Lions Lane leather bags and small goods." },
      { property: "og:title", content: "Collections | LIONS LANE" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Collections,
});

function Collections() {
  const { show } = Route.useSearch();
  const active = filters.find((f) => f.key === (show ?? "all")) ?? filters[0]!;
  const list = products.filter(active.test);
  // Bags always come first so they keep the visual lead on the "All" view.
  const ordered = [...list].sort(
    (a, b) => Number(b.category === "bags") - Number(a.category === "bags"),
  );

  return (
    <>
      <PageIntro
        eyebrow="Collections"
        title={
          active.key === "all"
            ? "The collection"
            : active.key === "pouches"
              ? "Small goods"
              : "The bags"
        }
      >
        <p>
          Every piece shown here is photographed from the Lions Lane range. Prices are placeholder
          demo content.
        </p>
      </PageIntro>

      <div className="mx-auto max-w-content px-(--spacing-page) pb-(--spacing-section)">
        <nav
          aria-label="Filter products"
          className="no-scrollbar -mx-(--spacing-page) overflow-x-auto px-(--spacing-page)"
        >
          <ul className="flex min-w-max gap-8 border-b border-foreground/15 pb-4">
            {filters.map((f) => (
              <li key={f.key}>
                <Link
                  to="/collections"
                  search={f.key === "all" ? {} : { show: f.key }}
                  aria-current={f.key === active.key ? "true" : undefined}
                  className={cn(
                    "eyebrow link-line transition-opacity",
                    f.key === active.key ? "opacity-100" : "opacity-50 hover:opacity-100",
                  )}
                >
                  {f.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="mt-6 text-xs text-muted-foreground" aria-live="polite">
          {ordered.length} {ordered.length === 1 ? "piece" : "pieces"}
        </p>

        <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-16 lg:grid-cols-3 lg:gap-x-8">
          {ordered.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 100} className={cn(i % 3 === 1 && "lg:mt-24")}>
              <ProductCard product={p} priority={i < 3} size="lg" />
            </Reveal>
          ))}
        </div>

        <section aria-labelledby="beyond-title" className="mt-28 md:mt-40">
          <Reveal>
            <p className="eyebrow text-cognac">Beyond bags</p>
            <h2 id="beyond-title" className="display mt-5 text-[clamp(2.4rem,5vw,4.5rem)]">
              Wallets, belts, travel &amp; more
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
              The range will grow beyond bags. These frames are placeholders until product
              photography is supplied, and are not yet for sale.
            </p>
          </Reveal>
          <div className="mt-12 grid grid-cols-2 gap-5 md:grid-cols-12 md:gap-8">
            {[
              {
                src: walletImg,
                alt: "A tan leather wallet",
                label: "Wallets",
                span: "md:col-span-3",
              },
              {
                src: beltImg,
                alt: "A dark brown leather belt with a metal buckle",
                label: "Belts",
                span: "md:col-span-3 md:mt-14",
              },
              {
                src: travelImg,
                alt: "A tan leather duffel bag",
                label: "Travel goods",
                span: "col-span-2 md:col-span-6",
              },
            ].map((x, i) => (
              <Reveal key={x.label} delay={i * 100} className={x.span}>
                <PlaceholderPhoto src={x.src} alt={x.alt} className="aspect-[7/5]" />
                <p className="mt-4 font-display text-2xl">{x.label}</p>
              </Reveal>
            ))}
            <Reveal className="col-span-2 md:col-span-12" delay={100}>
              <PlaceholderPhoto
                src={handsImg}
                alt="Hands stitching a piece of leather on a workbench"
                className="aspect-[16/6]"
              />
            </Reveal>
          </div>
        </section>
      </div>
    </>
  );
}
