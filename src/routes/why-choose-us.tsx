import { createFileRoute } from "@tanstack/react-router";
import { Stats, WhyChoose, QuickActions, Testimonials } from "@/components/site/Sections";
import { Faq } from "@/components/site/Faq";
import { SectionHeading } from "@/components/site/SectionHeading";
import { FinalCta } from "@/components/site/FinalCta";

export const Route = createFileRoute("/why-choose-us")({
  head: () => ({
    meta: [
      { title: "Why Choose Us | SHRII RAM ENTERPRISESZ, Indore" },
      { name: "description", content: "Premium quality, competitive prices, wholesale & retail supply, expert installation and a live display yard in Rau, Indore." },
      { property: "og:title", content: "Why Choose SHRII RAM ENTERPRISESZ" },
      { property: "og:description", content: "More than materials. A commitment to quality." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/why-choose-us" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/why-choose-us" }],
  }),
  component: Why,
});

function Why() {
  return (
    <div className="pt-[72px]">
      <WhyChoose asH1 />
      <Stats />
      <section className="py-20"><div className="container-site"><QuickActions /></div></section>
      <Testimonials />
      <section className="py-24"><div className="container-site grid gap-12 lg:grid-cols-[1fr_1.6fr]"><SectionHeading eyebrow="FAQ" title="Questions, answered." /><Faq /></div></section>
      <FinalCta />
    </div>
  );
}
