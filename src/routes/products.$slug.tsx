import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Check } from "lucide-react";

import { ProductGallery } from "@/components/brand-site/product-gallery";
import { ProductCard } from "@/components/brand-site/product-card";
import { Reveal } from "@/components/brand-site/reveal";
import { formatPrice, getProduct, products } from "@/data/products";
import { useBag } from "@/lib/bag-context";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.product;
    const title = p ? `${p.name} | LIONS LANE` : "Product | LIONS LANE";
    return {
      meta: [
        { title },
        {
          name: "description",
          content: p ? `${p.name}. ${p.summary}.` : "Lions Lane leather goods.",
        },
        { property: "og:title", content: title },
        { property: "og:type", content: "website" },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-content px-(--spacing-page) py-40 text-center">
      <h1 className="display text-6xl">Piece not found</h1>
      <Link to="/collections" className="eyebrow link-line mt-10 inline-block">
        Back to collections
      </Link>
    </div>
  ),
  component: ProductPage,
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  // Remount per product so gallery/colour state resets on navigation between products.
  return <ProductView key={product.slug} product={product} />;
}

function ProductView({ product }: { product: NonNullable<ReturnType<typeof getProduct>> }) {
  const { add, setOpen } = useBag();
  const [index, setIndex] = useState(0);
  const [colour, setColour] = useState(product.colours?.[0]?.name);
  const [added, setAdded] = useState(false);

  const related = [
    ...products.filter((p) => p.slug !== product.slug && p.type === product.type),
    ...products.filter(
      (p) => p.slug !== product.slug && p.type !== product.type && p.category === product.category,
    ),
  ].slice(0, 3);

  const onAdd = () => {
    add(product.slug, colour);
    setAdded(true);
    setOpen(true);
    window.setTimeout(() => setAdded(false), 2200);
  };

  return (
    <div className="mx-auto max-w-content px-(--spacing-page) pb-(--spacing-section)">
      <nav aria-label="Breadcrumb" className="py-6">
        <ol className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1 text-muted-foreground">
          <li>
            <Link to="/" className="hover:text-foreground">
              Home
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link to="/collections" className="hover:text-foreground">
              Collections
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link
              to="/collections"
              search={{ show: product.category === "bags" ? "bags" : "pouches" }}
              className="hover:text-foreground"
            >
              {product.category === "bags" ? "Bags" : "Small goods"}
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li aria-current="page" className="text-foreground">
            {product.name}
          </li>
        </ol>
      </nav>

      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="min-w-0 lg:col-span-7">
          <ProductGallery images={product.images} index={index} onIndexChange={setIndex} />
        </div>

        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow text-cognac">{product.type}</p>
            <h1 className="display mt-5 text-[clamp(2.6rem,4.6vw,4.4rem)]">{product.name}</h1>
            <p className="mt-6 text-lg">
              {formatPrice(product.price)}
              <span className="eyebrow ml-3 text-muted-foreground">Demo price</span>
            </p>

            <p className="mt-8 max-w-md text-base leading-relaxed text-muted-foreground">
              {product.description}
            </p>

            {product.colours && (
              <fieldset className="mt-9">
                <legend className="eyebrow">
                  Colour — <span className="text-muted-foreground">{colour}</span>
                </legend>
                <div className="mt-4 flex gap-3">
                  {product.colours.map((c) => (
                    <label key={c.name} className="cursor-pointer">
                      <input
                        type="radio"
                        name="colour"
                        value={c.name}
                        checked={colour === c.name}
                        onChange={() => {
                          setColour(c.name);
                          setIndex(c.image);
                        }}
                        className="peer sr-only"
                      />
                      <span
                        className="block h-9 w-9 rounded-full border border-foreground/20 ring-offset-4 ring-offset-background transition peer-checked:ring-1 peer-checked:ring-foreground peer-focus-visible:ring-2 peer-focus-visible:ring-ring"
                        style={{ backgroundColor: c.swatch }}
                      />
                      <span className="sr-only">{c.name}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            )}

            <button
              type="button"
              onClick={onAdd}
              className={cn(
                "eyebrow mt-10 flex w-full items-center justify-center gap-3 px-8 py-5 text-primary-foreground transition-colors",
                added ? "bg-cognac" : "bg-primary hover:bg-cognac",
              )}
            >
              {added ? (
                <>
                  <Check className="h-4 w-4" /> Added to bag
                </>
              ) : (
                "Add to bag"
              )}
            </button>
            <p className="mt-3 text-xs text-muted-foreground">
              Demonstration only — no payment or order is processed.
            </p>

            <div className="mt-12 border-t border-foreground/15 pt-8">
              <h2 className="eyebrow">Visible in the photographs</h2>
              <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
                {product.details.map((d) => (
                  <li key={d} className="flex gap-3">
                    <span aria-hidden className="mt-2 h-px w-4 shrink-0 bg-cognac" />
                    {d}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-xs text-muted-foreground/70">
                Dimensions, materials and care details to be confirmed.
              </p>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="mt-28 md:mt-40">
          <Reveal>
            <h2 id="related-title" className="display text-4xl md:text-6xl">
              You may also like
            </h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-14 md:grid-cols-3 md:gap-x-8">
            {related.map((p, i) => (
              <Reveal key={p.slug} delay={i * 100}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
