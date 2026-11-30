import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { formatPrice, type Product, type ProductImage } from "@/data/products";
import { cn } from "@/lib/utils";

type Props = {
  product: Product;
  /** Tailwind aspect-ratio class for the image frame. */
  aspect?: string;
  size?: "lg" | "md";
  priority?: boolean | undefined;
  className?: string;
  objectPosition?: string | undefined;
  /** Override the card image (e.g. a higher-resolution photograph). */
  image?: Pick<ProductImage, "src" | "alt" | "fit"> | undefined;
};

export function ProductCard({
  product,
  aspect = "aspect-[4/5]",
  size = "md",
  priority,
  className,
  objectPosition,
  image,
}: Props) {
  const img = image ?? product.card;
  return (
    <Link
      to="/products/$slug"
      params={{ slug: product.slug }}
      className={cn("group block", className)}
      aria-label={`${product.name} — ${formatPrice(product.price)}, view product`}
    >
      <div className={cn("relative overflow-hidden bg-[#f1ebe6]", aspect)}>
        <img
          src={img.src}
          alt={img.alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className={cn(
            "product-img h-full w-full",
            img.fit === "contain" ? "object-contain" : "object-cover",
          )}
          style={{ objectPosition }}
        />
        <span className="eyebrow absolute bottom-0 left-0 flex translate-y-full items-center gap-2 bg-ivory px-5 py-3 text-foreground transition-transform duration-500 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0 max-md:hidden">
          View product <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>
      <div className="mt-5 flex items-baseline justify-between gap-6">
        <div>
          <h3
            className={cn(
              "font-display leading-tight",
              size === "lg" ? "text-3xl md:text-4xl" : "text-[1.55rem]",
            )}
          >
            {product.name}
          </h3>
          <p className="mt-1.5 text-sm text-muted-foreground">{product.summary}</p>
        </div>
        <p className="shrink-0 text-sm">
          {formatPrice(product.price)}
          <span className="block text-right text-[0.625rem] uppercase tracking-widest text-muted-foreground">
            Demo price
          </span>
        </p>
      </div>
    </Link>
  );
}
