import { Facebook, Instagram, Twitter } from "lucide-react";

import { socials } from "@/data/contact";
import { cn } from "@/lib/utils";

const icons = {
  Instagram,
  Facebook,
  "X (Twitter)": Twitter,
} as const;

export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("flex items-center gap-3", className)}>
      {socials.map((s) => {
        const Icon = icons[s.label];
        return (
          <li key={s.label}>
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-current/30 transition-colors hover:border-cognac hover:text-cognac"
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
