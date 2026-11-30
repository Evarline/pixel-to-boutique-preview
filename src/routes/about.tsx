import { createFileRoute, Link } from "@tanstack/react-router";

import { PageIntro } from "@/components/brand-site/page-intro";
import { Reveal } from "@/components/brand-site/reveal";
import hoboCat from "@/assets/products/hobo-1.webp";
import cognacSofa from "@/assets/products/cognac-tote-sofa.webp";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About | LIONS LANE" },
      { name: "description", content: "About Lions Lane, a leather goods label." },
      { property: "og:title", content: "About | LIONS LANE" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: About,
});

function About() {
  return (
    <>
      <PageIntro
        eyebrow="About"
        title={
          <>
            Lions Lane, <span className="italic text-cognac">in brief.</span>
          </>
        }
      />
      <section className="mx-auto grid max-w-content gap-12 px-(--spacing-page) pb-(--spacing-section) md:grid-cols-12">
        <Reveal mask className="md:col-span-5">
          <img
            src={cognacSofa}
            alt="A cognac leather tote on a blue sofa"
            loading="lazy"
            className="aspect-[4/5] w-full object-cover"
          />
        </Reveal>
        <div className="md:col-span-5 md:col-start-8 md:pt-24">
          <Reveal>
            <p className="font-display text-3xl leading-snug md:text-4xl">
              Lions Lane is a leather goods label making bags and small goods.
            </p>
            <p className="mt-8 text-base leading-relaxed text-muted-foreground">
              The full brand story — origins, people, materials and methods — will be written with
              the team. Until then, this page deliberately says no more than we can stand behind.
            </p>
            <p className="mt-4 text-xs text-muted-foreground/70">Provisional copy.</p>
            <img
              src={hoboCat}
              alt="The black slouch hobo shoulder bag"
              loading="lazy"
              className="mt-14 hidden aspect-[4/3] w-2/3 object-cover md:block"
            />
            <Link to="/contact" className="eyebrow link-line mt-12 inline-block">
              Get in touch
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
