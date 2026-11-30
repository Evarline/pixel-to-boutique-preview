import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Wordmark } from "@/components/brand-site/site-header";
import { SocialLinks } from "@/components/brand-site/social-links";
import { contact } from "@/data/contact";

const columns = [
  {
    title: "Shop",
    links: [
      { label: "All collections", to: "/collections", search: {} },
      { label: "Bags", to: "/collections", search: { show: "bags" } },
      { label: "Pouches", to: "/collections", search: { show: "pouches" } },
    ],
  },
  {
    title: "House",
    links: [
      { label: "Craftsmanship", to: "/craftsmanship", search: {} },
      { label: "About", to: "/about", search: {} },
      { label: "Contact", to: "/contact", search: {} },
    ],
  },
] as const;

export function SiteFooter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (email.trim()) setDone(true); // demo only: nothing is sent or stored
  };

  return (
    <footer className="bg-espresso text-ivory">
      <div className="mx-auto max-w-content px-(--spacing-page) pb-10 pt-24 md:pt-32">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="eyebrow text-ivory/50">Letters from the workshop</p>
            <h2 className="display mt-6 max-w-xl text-5xl md:text-6xl">
              Be the first to see what comes next.
            </h2>
            {done ? (
              <p role="status" className="mt-10 font-display text-2xl text-cognac">
                Thank you — this is a demo, so nothing was sent.
              </p>
            ) : (
              <form
                onSubmit={submit}
                className="mt-10 flex max-w-lg items-end gap-4 border-b border-ivory/30 pb-3 focus-within:border-ivory"
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  autoComplete="email"
                  className="w-full bg-transparent py-2 text-base text-ivory outline-none placeholder:text-ivory/40"
                />
                <button
                  type="submit"
                  className="eyebrow group flex shrink-0 items-center gap-2 py-2 hover:text-cognac"
                >
                  Subscribe{" "}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </form>
            )}
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-6 lg:pl-10">
            {columns.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <p className="eyebrow text-ivory/50">{col.title}</p>
                <ul className="mt-6 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        to={l.to}
                        search={l.search}
                        className="text-sm text-ivory/85 transition-colors hover:text-cognac"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
            <div className="col-span-2 sm:col-span-1">
              <p className="eyebrow text-ivory/50">Contact</p>
              <ul className="mt-6 space-y-3 text-sm text-ivory/85">
                <li>
                  <a href={`mailto:${contact.email}`} className="hover:text-cognac">
                    {contact.email}
                  </a>
                </li>
                <li>
                  <a href={contact.phoneHref} className="hover:text-cognac">
                    {contact.phone}
                  </a>
                </li>
                <li>{contact.location}</li>
              </ul>
              <p className="eyebrow mt-8 text-ivory/50">Follow</p>
              <SocialLinks className="mt-4 text-ivory/85" />
            </div>
          </div>
        </div>

        <Link to="/" aria-label="LIONS LANE home" className="mt-24 block text-center md:mt-32">
          <Wordmark className="block text-[clamp(2.2rem,9.5vw,9rem)] leading-none tracking-[0.18em] text-ivory/95" />
        </Link>

        <div className="mt-14 flex flex-col gap-3 border-t border-ivory/15 pt-6 text-xs text-ivory/50 sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} Lions Lane. Frontend demonstration — no orders are taken.
          </p>
          <p>Prices shown are placeholder demo content.</p>
        </div>
      </div>
    </footer>
  );
}
