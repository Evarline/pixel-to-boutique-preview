import { useEffect, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Menu, Minus, Plus, Search, ShoppingBag, X } from "lucide-react";

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { formatPrice, getProduct, products } from "@/data/products";
import { useBag } from "@/lib/bag-context";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Collections", to: "/collections", search: {} },
  { label: "Bags", to: "/collections", search: { show: "bags" } },
  { label: "Craftsmanship", to: "/craftsmanship", search: {} },
  { label: "About", to: "/about", search: {} },
] as const;

export function Wordmark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "font-display text-[1.45rem] font-medium tracking-[0.32em] uppercase",
        className,
      )}
    >
      Lions Lane
    </span>
  );
}

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { count, setOpen } = useBag();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const linkClass = "eyebrow link-line text-foreground/80 transition-colors hover:text-foreground";

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <header
        className={cn(
          "sticky top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-500",
          scrolled
            ? "border-b border-border/70 bg-background/90 backdrop-blur-md"
            : "border-b border-transparent bg-background",
        )}
      >
        <div className="mx-auto grid h-[4.5rem] max-w-content grid-cols-[1fr_auto_1fr] items-center px-(--spacing-page)">
          <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                search={item.search}
                className={linkClass}
                activeOptions={{ includeSearch: true }}
                activeProps={{ "aria-current": "page", className: "text-foreground" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="-ml-2 flex h-11 w-11 items-center justify-center lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" strokeWidth={1.5} />
          </button>

          <Link to="/" aria-label="LIONS LANE — home" className="justify-self-center">
            <Wordmark />
          </Link>

          <div className="flex items-center justify-self-end">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex h-11 w-11 items-center justify-center transition-opacity hover:opacity-60"
              aria-label="Search products"
            >
              <Search className="h-[1.15rem] w-[1.15rem]" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="relative -mr-2 flex h-11 w-11 items-center justify-center transition-opacity hover:opacity-60"
              aria-label={`Open shopping bag, ${count} ${count === 1 ? "item" : "items"}`}
            >
              <ShoppingBag className="h-[1.15rem] w-[1.15rem]" strokeWidth={1.5} />
              {count > 0 && (
                <span className="absolute right-1 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-cognac px-1 text-[0.625rem] font-semibold text-hero-surface">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent
          side="left"
          className="flex w-full max-w-none flex-col bg-espresso p-0 text-ivory sm:max-w-none [&>button]:right-5 [&>button]:top-5 [&>button]:h-11 [&>button]:w-11 [&>button]:text-ivory [&>button]:opacity-100 [&>button>svg]:mx-auto [&>button>svg]:h-6 [&>button>svg]:w-6"
        >
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <SheetDescription className="sr-only">Site navigation</SheetDescription>
          <div className="flex h-[4.5rem] items-center px-(--spacing-page)">
            <Wordmark className="text-ivory" />
          </div>
          <nav
            aria-label="Mobile"
            className="flex flex-1 flex-col justify-center gap-2 px-(--spacing-page)"
          >
            {navItems.map((item, i) => (
              <Link
                key={item.label}
                to={item.to}
                search={item.search}
                onClick={() => setMenuOpen(false)}
                className="hero-rise font-display text-[3.25rem] leading-[1.1] tracking-tight text-ivory/90 transition-colors hover:text-cognac"
                style={{ "--delay": `${120 + i * 80}ms` } as React.CSSProperties}
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className="eyebrow mt-8 text-ivory/60 hover:text-ivory"
            >
              Contact
            </Link>
          </nav>
          <p className="eyebrow px-(--spacing-page) pb-8 text-ivory/40">Demo storefront</p>
        </SheetContent>
      </Sheet>

      {/* Search demo */}
      <CommandDialog open={searchOpen} onOpenChange={setSearchOpen}>
        <CommandInput placeholder="Search bags and small goods…" />
        <CommandList>
          <CommandEmpty>No products match your search.</CommandEmpty>
          <CommandGroup heading="Products">
            {products.map((p) => (
              <CommandItem
                key={p.slug}
                value={`${p.name} ${p.type}`}
                onSelect={() => {
                  setSearchOpen(false);
                  navigate({ to: "/products/$slug", params: { slug: p.slug } });
                }}
              >
                <img src={p.card.src} alt="" className="mr-3 h-10 w-10 object-cover" />
                <span className="flex-1">{p.name}</span>
                <span className="text-xs text-muted-foreground">{p.type}</span>
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>

      <BagDrawer />
    </>
  );
}

function BagDrawer() {
  const { lines, open, setOpen, setQty, clear } = useBag();
  const detailed = lines.flatMap((l) => {
    const product = getProduct(l.slug);
    return product ? [{ ...l, product }] : [];
  });
  const subtotal = detailed.reduce((n, l) => n + l.product.price * l.qty, 0);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent
        side="right"
        className="flex w-full flex-col gap-0 bg-background p-0 sm:max-w-md"
      >
        <div className="border-b px-6 py-5">
          <SheetTitle className="font-display text-2xl font-medium">Your bag</SheetTitle>
          <SheetDescription className="mt-1 text-xs">
            Demonstration only — nothing is purchased or stored.
          </SheetDescription>
        </div>

        {detailed.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-6 px-6 text-center">
            <p className="font-display text-3xl">Your bag is empty.</p>
            <Link
              to="/collections"
              search={{ show: "bags" }}
              onClick={() => setOpen(false)}
              className="eyebrow link-line"
            >
              Explore bags
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y overflow-y-auto px-6">
              {detailed.map(({ product, colour, qty }) => (
                <li key={`${product.slug}-${colour}`} className="flex gap-4 py-5">
                  <img src={product.card.src} alt="" className="h-24 w-20 shrink-0 object-cover" />
                  <div className="flex min-w-0 flex-1 flex-col">
                    <Link
                      to="/products/$slug"
                      params={{ slug: product.slug }}
                      onClick={() => setOpen(false)}
                      className="font-display text-xl leading-tight"
                    >
                      {product.name}
                    </Link>
                    {colour && <span className="mt-1 text-xs text-muted-foreground">{colour}</span>}
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="flex items-center border">
                        <button
                          type="button"
                          aria-label={`Decrease quantity of ${product.name}`}
                          className="flex h-8 w-8 items-center justify-center"
                          onClick={() => setQty(product.slug, colour, qty - 1)}
                        >
                          {qty === 1 ? (
                            <X className="h-3.5 w-3.5" />
                          ) : (
                            <Minus className="h-3.5 w-3.5" />
                          )}
                        </button>
                        <span className="w-6 text-center text-sm" aria-live="polite">
                          {qty}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase quantity of ${product.name}`}
                          className="flex h-8 w-8 items-center justify-center"
                          onClick={() => setQty(product.slug, colour, qty + 1)}
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="text-sm">{formatPrice(product.price * qty)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t px-6 py-6">
              <div className="flex items-baseline justify-between">
                <span className="eyebrow">Subtotal (demo)</span>
                <span className="font-display text-2xl">{formatPrice(subtotal)}</span>
              </div>
              <button
                type="button"
                disabled
                className="eyebrow mt-5 w-full cursor-not-allowed bg-primary/90 py-4 text-primary-foreground opacity-60"
              >
                Checkout unavailable in demo
              </button>
              <button
                type="button"
                onClick={clear}
                className="eyebrow mt-4 w-full text-center text-muted-foreground hover:text-foreground"
              >
                Empty bag
              </button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
