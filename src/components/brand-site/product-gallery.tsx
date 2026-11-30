import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, Maximize2, X, ZoomIn, ZoomOut } from "lucide-react";

import type { ProductImage } from "@/data/products";
import { cn } from "@/lib/utils";

type Props = {
  images: ProductImage[];
  /** Controlled index (so colour swatches can jump to an image). */
  index: number;
  onIndexChange: (i: number) => void;
};

/** Soft blurred copy of the photo fills letterboxing so mixed aspect ratios sit on one calm surface. */
function Backdrop({ src }: { src: string }) {
  return (
    <img
      src={src}
      alt=""
      aria-hidden
      className="absolute inset-0 h-full w-full scale-125 object-cover opacity-70 blur-2xl"
    />
  );
}

function useSwipe(onPrev: () => void, onNext: () => void) {
  const start = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  return {
    swiped,
    handlers: {
      onPointerDown: (e: PointerEvent) => {
        start.current = { x: e.clientX, y: e.clientY };
        swiped.current = false;
      },
      onPointerUp: (e: PointerEvent) => {
        if (!start.current) return;
        const dx = e.clientX - start.current.x;
        const dy = e.clientY - start.current.y;
        start.current = null;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          swiped.current = true;
          if (dx > 0) onPrev();
          else onNext();
        }
      },
      onPointerCancel: () => {
        start.current = null;
      },
    },
  };
}

export function ProductGallery({ images, index, onIndexChange }: Props) {
  const [lightbox, setLightbox] = useState(false);
  const count = images.length;
  const go = useCallback((i: number) => onIndexChange((i + count) % count), [count, onIndexChange]);
  const prev = () => go(index - 1);
  const next = () => go(index + 1);
  const swipe = useSwipe(prev, next);
  const current = images[index]!;
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    thumbRefs.current[index]?.scrollIntoView({
      block: "nearest",
      inline: "nearest",
      behavior: "smooth",
    });
  }, [index]);

  const onKeyDown = (e: KeyboardEvent) => {
    if (count < 2) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    }
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    }
    if (e.key === "Home") {
      e.preventDefault();
      go(0);
    }
    if (e.key === "End") {
      e.preventDefault();
      go(count - 1);
    }
  };

  return (
    <div
      className="flex min-w-0 flex-col gap-4 lg:flex-row-reverse lg:gap-6"
      role="group"
      aria-roledescription="carousel"
      aria-label="Product photographs"
      onKeyDown={onKeyDown}
    >
      <div className="relative min-w-0 flex-1">
        <div
          className="relative aspect-[4/5] touch-pan-y select-none overflow-hidden bg-sand sm:aspect-[5/6] lg:aspect-[4/5]"
          {...swipe.handlers}
        >
          <Backdrop src={current.src} />
          <button
            type="button"
            onClick={() => {
              if (!swipe.swiped.current) setLightbox(true);
            }}
            className="zoom-surface absolute inset-0 block h-full w-full"
            aria-label={`Open ${current.label} in full screen viewer`}
          >
            <img
              key={current.src}
              src={current.src}
              alt={current.alt}
              draggable={false}
              className="relative h-full w-full animate-in fade-in object-contain duration-500"
            />
          </button>

          <span className="eyebrow pointer-events-none absolute left-4 top-4 bg-ivory/90 px-3 py-2 text-foreground">
            {current.label}
          </span>
          <button
            type="button"
            onClick={() => setLightbox(true)}
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center bg-ivory/90 transition-colors hover:bg-ivory"
            aria-label="Full screen"
          >
            <Maximize2 className="h-4 w-4" strokeWidth={1.5} />
          </button>

          {count > 1 && (
            <>
              <button
                type="button"
                onClick={prev}
                aria-label="Previous photograph"
                className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-ivory/90 transition-colors hover:bg-ivory"
              >
                <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next photograph"
                className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-ivory/90 transition-colors hover:bg-ivory"
              >
                <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
              </button>
              <p
                className="eyebrow absolute bottom-4 right-4 bg-ivory/90 px-3 py-2"
                aria-live="polite"
              >
                {index + 1} / {count}
              </p>
            </>
          )}
        </div>
      </div>

      {count > 1 && (
        <ul
          className="no-scrollbar -mx-(--spacing-page) flex gap-3 overflow-x-auto px-(--spacing-page) lg:mx-0 lg:max-h-[42rem] lg:w-24 lg:shrink-0 lg:flex-col lg:overflow-y-auto lg:overflow-x-hidden lg:px-0"
          aria-label="Choose photograph"
        >
          {images.map((im, i) => (
            <li key={im.src} className="shrink-0">
              <button
                ref={(el) => {
                  thumbRefs.current[i] = el;
                }}
                type="button"
                onClick={() => onIndexChange(i)}
                aria-label={`Show ${im.label}`}
                aria-current={i === index}
                className={cn(
                  "relative block h-24 w-[4.75rem] overflow-hidden bg-sand outline-offset-2 transition-opacity lg:h-28 lg:w-24",
                  i === index
                    ? "opacity-100 ring-1 ring-foreground ring-offset-2 ring-offset-background"
                    : "opacity-55 hover:opacity-100",
                )}
              >
                <img
                  src={im.src}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </button>
            </li>
          ))}
        </ul>
      )}

      <Lightbox open={lightbox} onOpenChange={setLightbox} images={images} index={index} go={go} />
    </div>
  );
}

function Lightbox({
  open,
  onOpenChange,
  images,
  index,
  go,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  images: ProductImage[];
  index: number;
  go: (i: number) => void;
}) {
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });
  const current = images[index]!;
  const swipe = useSwipe(
    () => go(index - 1),
    () => go(index + 1),
  );

  useEffect(() => setZoomed(false), [index, open]);

  const track = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setOrigin({
      x: ((e.clientX - r.left) / r.width) * 100,
      y: ((e.clientY - r.top) / r.height) * 100,
    });
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") go(index + 1);
    else if (e.key === "ArrowLeft") go(index - 1);
    else if (e.key === "+" || e.key === "=") setZoomed(true);
    else if (e.key === "-") setZoomed(false);
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-espresso/95 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content
          onKeyDown={onKeyDown}
          className="fixed inset-0 z-[61] flex flex-col text-ivory outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0"
        >
          <Dialog.Title className="sr-only">{current.alt}</Dialog.Title>
          <Dialog.Description className="sr-only">
            Full screen photograph viewer. Use the left and right arrow keys to change photograph,
            plus to zoom in, minus to zoom out, and Escape to close.
          </Dialog.Description>

          <div className="flex items-center justify-between px-(--spacing-page) py-4">
            <p className="eyebrow text-ivory/70" aria-live="polite">
              {current.label} · {index + 1} / {images.length}
            </p>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                aria-pressed={zoomed}
                className="flex h-11 w-11 items-center justify-center hover:text-cognac"
                aria-label={zoomed ? "Zoom out" : "Zoom in"}
              >
                {zoomed ? (
                  <ZoomOut className="h-5 w-5" strokeWidth={1.5} />
                ) : (
                  <ZoomIn className="h-5 w-5" strokeWidth={1.5} />
                )}
              </button>
              <Dialog.Close
                className="flex h-11 w-11 items-center justify-center hover:text-cognac"
                aria-label="Close viewer"
              >
                <X className="h-6 w-6" strokeWidth={1.5} />
              </Dialog.Close>
            </div>
          </div>

          <div className="relative min-h-0 flex-1 px-4 md:px-20">
            <div
              {...(zoomed ? {} : swipe.handlers)}
              onPointerMove={zoomed ? track : undefined}
              onClick={(e) => {
                if (swipe.swiped.current) return;
                track(e as unknown as PointerEvent<HTMLDivElement>);
                setZoomed((z) => !z);
              }}
              data-zoomed={zoomed}
              className={cn(
                "zoom-surface relative mx-auto h-full max-w-6xl overflow-hidden",
                zoomed ? "touch-none" : "touch-pan-y",
              )}
            >
              <img
                key={current.src}
                src={current.src}
                alt={current.alt}
                draggable={false}
                className="h-full w-full select-none object-contain transition-transform duration-500 ease-out"
                style={{
                  transform: zoomed ? "scale(2.4)" : "scale(1)",
                  transformOrigin: `${origin.x}% ${origin.y}%`,
                }}
              />
            </div>
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(index - 1)}
                  aria-label="Previous photograph"
                  className="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center hover:text-cognac md:left-6"
                >
                  <ChevronLeft className="h-7 w-7" strokeWidth={1.25} />
                </button>
                <button
                  type="button"
                  onClick={() => go(index + 1)}
                  aria-label="Next photograph"
                  className="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center hover:text-cognac md:right-6"
                >
                  <ChevronRight className="h-7 w-7" strokeWidth={1.25} />
                </button>
              </>
            )}
          </div>

          <ul
            className="no-scrollbar flex justify-center gap-2 overflow-x-auto px-4 py-4"
            aria-label="Choose photograph"
          >
            {images.map((im, i) => (
              <li key={im.src} className="shrink-0">
                <button
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Show ${im.label}`}
                  aria-current={i === index}
                  className={cn(
                    "block h-14 w-12 overflow-hidden transition-opacity",
                    i === index ? "opacity-100 ring-1 ring-ivory" : "opacity-40 hover:opacity-100",
                  )}
                >
                  <img src={im.src} alt="" className="h-full w-full object-cover" />
                </button>
              </li>
            ))}
          </ul>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
