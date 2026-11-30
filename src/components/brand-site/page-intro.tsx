import type { ReactNode } from "react";

import { Reveal } from "@/components/brand-site/reveal";

export function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="mx-auto max-w-content px-(--spacing-page) pb-16 pt-16 md:pb-24 md:pt-28">
      <Reveal>
        <p className="eyebrow text-cognac">{eyebrow}</p>
        <h1 className="display mt-6 max-w-5xl text-[clamp(3.2rem,8vw,8rem)]">{title}</h1>
        {children && (
          <div className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground">
            {children}
          </div>
        )}
      </Reveal>
    </header>
  );
}
