import { createFileRoute, Link } from "@tanstack/react-router";
import { commercialJaliFacade as hero } from "@/lib/images";
import { yardStorefront as yard } from "@/lib/images";
import { SITE } from "@/lib/site";
import { PageHero } from "@/components/site/PageHero";
import { Reveal, ImageReveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Stats, WhyChoose } from "@/components/site/Sections";
import { FinalCta } from "@/components/site/FinalCta";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | SHRII RAM ENTERPRISESZ, Rau, Indore" },
      { name: "description", content: "12+ years supplying construction materials in Indore. Led by Rahul Chouhan, with 180+ completed sites, wholesale & retail supply and a live display yard." },
      { property: "og:title", content: "About SHRII RAM ENTERPRISESZ" },
      { property: "og:description", content: "12+ years of quality construction materials in Indore." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/about" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

function About() {
  return (
    <>
      <PageHero eyebrow="About us" title="Quality you can trust. Experience you can rely on." intro={`For over ${SITE.years} years, ${SITE.name} has supplied dependable construction materials to builders, contractors and home owners across Indore.`} image={hero.url} />
      <Stats />
      <section className="py-24 md:py-32">
        <div className="container-site grid items-center gap-14 lg:grid-cols-2">
          <ImageReveal src={yard.url} alt="Shrii Ram Enterprisesz showroom front" className="aspect-[4/5]" />
          <div>
            <SectionHeading eyebrow="Our story" title="A trusted name on A.B. Road, Rau." />
            <Reveal delay={0.1} className="mt-6 space-y-5 text-lg leading-relaxed text-muted-foreground">
              <p>{SITE.name} is led by proprietor <strong className="text-foreground">{SITE.owner}</strong>. What started as a commitment to supplying honest, good-quality materials has grown over {SITE.years}+ years into {SITE.sites}+ successfully completed sites.</p>
              <p>We supply materials for residential, commercial and infrastructure needs — from AAC blocks and bricks for walling to terracotta jali and cladding bricks for elevations, paver blocks for landscaping and site essentials like aggregates, cover blocks and adhesives.</p>
              <p>Our physical display yard lets you see and compare materials before you buy, and our team supports you with competitive quotations, wholesale and retail supply, and expert installation services.</p>
            </Reveal>
            <Reveal delay={0.2} className="mt-10 flex flex-wrap gap-3">
              <Link to="/products" className="bg-primary px-6 py-3.5 font-semibold text-primary-foreground hover:bg-ink">Explore Products</Link>
              <Link to="/display-yard" className="border border-foreground px-6 py-3.5 font-semibold hover:bg-foreground hover:text-background">Visit the Display Yard</Link>
            </Reveal>
          </div>
        </div>
      </section>
      <WhyChoose />
      <FinalCta />
    </>
  );
}
