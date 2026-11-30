import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from "react";

import { cn } from "@/lib/utils";

type RevealProps = {
  as?: ElementType;
  className?: string;
  delay?: number;
  /** Use a clip-path mask reveal (for imagery) instead of a fade-rise. */
  mask?: boolean;
  children: ReactNode;
};

/**
 * Fade/mask reveal on scroll. Content renders visible on the server and before hydration;
 * elements that start below the fold are armed (hidden) on mount and revealed once.
 */
export function Reveal({ as: Tag = "div", className, delay = 0, mask, children }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [state, setState] = useState<{ armed: boolean; visible: boolean }>({
    armed: false,
    visible: false,
  });

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) return; // already on screen
    setState({ armed: true, visible: false });
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setState({ armed: true, visible: true });
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={cn(mask ? "mask-reveal" : "reveal", className)}
      data-armed={state.armed}
      data-visible={state.visible}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}

/** Writes a small vertical offset to `--hero-shift` on the element while it is in view. Skipped for reduced motion. */
export function useParallax<T extends HTMLElement>(strength = 0.08) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = Math.min(window.scrollY, window.innerHeight * 1.2);
      el.style.setProperty("--hero-shift", `${(y * strength).toFixed(1)}px`);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [strength]);
  return ref;
}
