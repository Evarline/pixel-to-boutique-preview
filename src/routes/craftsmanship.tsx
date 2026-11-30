import { createFileRoute, Link } from "@tanstack/react-router";

import { WorkshopVideo } from "@/components/brand-site/home-sections";
import { PageIntro } from "@/components/brand-site/page-intro";
import { Reveal } from "@/components/brand-site/reveal";
import pebbledWorkshop from "@/assets/products/pebbled-workshop.webp";
import hoboPhoto from "@/assets/products/hobo-photo.webp";
import pouchStack from "@/assets/products/pouch-black-stack.webp";

export const Route = createFileRoute("/craftsmanship")({
  head: () => ({
    meta: [
      { title: "Craftsmanship | LIONS LANE" },
      { name: "description", content: "Footage and photographs from the Lions Lane workshop." },
      { property: "og:title", content: "Craftsmanship | LIONS LANE" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Craftsmanship,
});

function Craftsmanship() {
  return (
    <>
      <PageIntro
        eyebrow="Craftsmanship"
        title={
          <>
            Inside <span className="italic text-cognac">the workshop.</span>
          </>
        }
      >
        <p>
          Footage and photographs from the Lions Lane bench. Process details will be added once
          confirmed.
        </p>
      </PageIntro>

      <section className="bg-espresso text-ivory">
        <div className="mx-auto grid max-w-content items-center gap-12 px-(--spacing-page) py-(--spacing-section) lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <WorkshopVideo className="max-w-[36rem]" />
          </Reveal>
          <Reveal className="lg:col-span-5 lg:col-start-8" delay={120}>
            <p className="eyebrow text-cognac">On the bench</p>
            <p className="display mt-6 text-4xl md:text-5xl">
              Suede pouches, sorted in stacks beside tools and fittings.
            </p>
            <p className="mt-6 text-xs text-ivory/40">Provisional caption.</p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-content px-(--spacing-page) py-(--spacing-section)">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <Reveal mask className="md:col-span-5">
            <img
              src={pebbledWorkshop}
              alt="Two finished leather totes beside a workshop tool wall"
              loading="lazy"
              className="aspect-[3/4] w-full object-cover object-[50%_70%]"
            />
          </Reveal>
          <Reveal mask delay={120} className="md:col-span-4 md:col-start-7">
            <img
              src={hoboPhoto}
              alt="A black leather hobo bag in the workshop"
              loading="lazy"
              className="aspect-[3/4] w-full object-cover"
            />
          </Reveal>
          <Reveal mask delay={200} className="md:col-span-3">
            <img
              src={pouchStack}
              alt="Black suede pouches lined up with zips facing the camera"
              loading="lazy"
              className="aspect-[3/4] w-full object-cover object-[50%_70%]"
            />
          </Reveal>
        </div>
        <div className="mt-20 text-center">
          <Link to="/collections" search={{ show: "bags" }} className="eyebrow link-line">
            Explore bags
          </Link>
        </div>
      </section>
    </>
  );
}
