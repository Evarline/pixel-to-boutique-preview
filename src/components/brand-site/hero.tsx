import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { useParallax } from "@/components/brand-site/reveal";
import { formatPrice, getProduct } from "@/data/products";

/**
 * HERO ASSET SLOT
 * No dedicated campaign photograph or hero film has been supplied yet, so the opening scene
 * uses the strongest supplied bag photograph (cognac tote on the sofa). Pass `videoSrc`
 * (and optionally `poster`) to swap in a campaign film; the photograph stays as the fallback.
 */
type HeroProps = { videoSrc?: string; poster?: string };

export function Hero({ videoSrc, poster }: HeroProps) {
  const product = getProduct("buckled-cognac-briefcase-tote")!;
  const photo = product.images[0]!;
  const parallax = useParallax<HTMLDivElement>(0.06);

  return (
    <section
      aria-labelledby="hero-title"
      className="hero relative grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
    >
      <div className="relative z-10 flex flex-col justify-between px-(--spacing-page) pb-10 pt-20 lg:pb-14 lg:pt-20">
        <div>
          <p
            className="eyebrow hero-rise text-cognac"
            style={{ "--delay": "300ms" } as React.CSSProperties}
          >
            The bag edit
          </p>
          <h1 id="hero-title" className="display mt-7 text-[clamp(3.6rem,min(8.4vw,13svh),8rem)]">
            <span className="hero-line">
              <span style={{ "--delay": "450ms" } as React.CSSProperties}>Leather,</span>
            </span>
            <span className="hero-line">
              <span style={{ "--delay": "580ms" } as React.CSSProperties}>made to</span>
            </span>
            <span className="hero-line">
              <span
                className="italic text-cognac"
                style={{ "--delay": "710ms" } as React.CSSProperties}
              >
                be carried.
              </span>
            </span>
          </h1>
          <p
            className="hero-rise mt-8 max-w-sm text-base leading-relaxed text-muted-foreground"
            style={{ "--delay": "950ms" } as React.CSSProperties}
          >
            Considered leather bags in cognac, black, teal and red — and the small goods that go
            inside them.
          </p>
          <div
            className="hero-rise mt-10 flex flex-wrap items-center gap-x-8 gap-y-5"
            style={{ "--delay": "1100ms" } as React.CSSProperties}
          >
            <Link
              to="/collections"
              search={{ show: "bags" }}
              className="eyebrow group inline-flex items-center gap-4 bg-primary px-8 py-[1.15rem] text-primary-foreground transition-colors hover:bg-cognac"
            >
              Explore Bags
              <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1.5" />
            </Link>
            <Link to="/craftsmanship" className="eyebrow link-line">
              The workshop
            </Link>
          </div>
        </div>

        <div className="eyebrow scroll-cue mt-14 hidden items-center gap-4 text-muted-foreground lg:flex lg:flex-col lg:items-start">
          <span className="[writing-mode:vertical-rl]">Scroll</span>
        </div>
      </div>

      <div className="relative order-first min-h-[62svh] lg:order-none lg:min-h-0">
        <div className="hero-frame absolute inset-0 overflow-hidden bg-espresso lg:left-0">
          <div ref={parallax} className="hero-media absolute inset-0 -top-[4%] h-[108%]">
            {videoSrc ? (
              <video
                className="h-full w-full object-cover"
                src={videoSrc}
                poster={poster ?? photo.src}
                autoPlay
                muted
                loop
                playsInline
                aria-hidden
              />
            ) : (
              <img
                src={photo.src}
                alt={`${product.name} resting on a blue velvet sofa`}
                fetchPriority="high"
                className="h-full w-full object-cover object-[50%_30%]"
              />
            )}
          </div>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-espresso/45 to-transparent"
          />
        </div>

        <Link
          to="/products/$slug"
          params={{ slug: product.slug }}
          className="hero-rise group absolute -bottom-10 left-5 right-5 z-10 sm:right-auto flex items-center gap-5 bg-ivory px-6 py-5 shadow-[0_20px_50px_-20px_oklch(0.2_0.03_43/0.5)] lg:-left-14 lg:bottom-14"
          style={{ "--delay": "1500ms" } as React.CSSProperties}
        >
          <span>
            <span className="eyebrow block text-muted-foreground">Pictured</span>
            <span className="mt-1.5 block font-display text-xl leading-tight">{product.name}</span>
            <span className="mt-1 block text-xs text-muted-foreground">
              {formatPrice(product.price)} · demo price
            </span>
          </span>
          <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-500 group-hover:translate-x-1.5" />
        </Link>
      </div>
    </section>
  );
}
