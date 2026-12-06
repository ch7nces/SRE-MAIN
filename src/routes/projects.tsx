import { createFileRoute } from "@tanstack/react-router";
import { boundaryWallLandscape as hero } from "@/lib/images";
import { PageHero } from "@/components/site/PageHero";
import { Gallery } from "@/components/site/Gallery";
import { APPLICATIONS, GALLERY } from "@/components/site/content";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { FinalCta } from "@/components/site/FinalCta";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects & Gallery | SHRII RAM ENTERPRISESZ, Indore" },
      { name: "description", content: "180+ completed sites. See materials from our Rau, Indore yard and ideas for jali, cladding, pavers and brickwork." },
      { property: "og:title", content: "180+ Sites. Countless Possibilities." },
      { property: "og:description", content: "Gallery of construction materials from SHRII RAM ENTERPRISESZ." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/projects" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/projects" }],
  }),
  component: Projects,
});

function Projects() {
  return (
    <>
      <PageHero eyebrow="Projects" title="180+ sites. Countless possibilities." intro="Materials from our yard and ideas for how they come together — from elevations and boundary walls to landscaped courtyards." image={hero.url} />
      <section className="py-20 md:py-28"><div className="container-site"><Gallery items={GALLERY} /></div></section>
      <section className="bg-secondary py-20 md:py-28">
        <div className="container-site">
          <SectionHeading eyebrow="Applications" title="Built for every kind of project." />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {APPLICATIONS.map((a, i) => (
              <Reveal key={a.title} delay={(i % 3) * 0.08} className="border border-border bg-card">
                <img src={a.img} alt={a.title} loading="lazy" className="aspect-[16/10] w-full object-cover" />
                <div className="p-6"><h3 className="text-xl font-bold">{a.title}</h3><p className="mt-2 text-sm text-muted-foreground">{a.text}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
