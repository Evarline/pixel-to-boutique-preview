import { cn } from "@/lib/utils";

type Props = {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
};

/**
 * Stand-in photograph. These images are cropped from the design mockup and show products that
 * are not part of the Lions Lane catalogue, so each one is visibly tagged until real
 * campaign / product photography replaces it.
 */
export function PlaceholderPhoto({ src, alt, className, imgClassName }: Props) {
  return (
    <div className={cn("relative overflow-hidden bg-espresso", className)}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={cn("h-full w-full object-cover", imgClassName)}
      />
      <span className="eyebrow absolute left-3 top-3 bg-ivory/90 px-2.5 py-1.5 text-[0.5625rem] text-foreground">
        Placeholder photo
      </span>
    </div>
  );
}
