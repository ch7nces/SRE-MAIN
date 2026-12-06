import { createFileRoute } from "@tanstack/react-router";
import { terracottaJaliStock as hero } from "@/lib/images";
import { PageHero } from "@/components/site/PageHero";
import { DisplayYard } from "@/components/site/Sections";
import { FinalCta } from "@/components/site/FinalCta";

export const Route = createFileRoute("/display-yard")({
  head: () => ({
    meta: [
      { title: "Display Yard in Rau, Indore | SHRII RAM ENTERPRISESZ" },
      { name: "description", content: "Visit our construction materials display yard at Orawala Complex, A.B. Road, Rau, Indore. See, touch and compare before you buy." },
      { property: "og:title", content: "Visit Our Display Yard — Rau, Indore" },
      { property: "og:description", content: "Don't just see the quality. Experience it." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/display-yard" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/display-yard" }],
  }),
  component: Yard,
});

function Yard() {
  return (
    <>
      <PageHero eyebrow="Display yard" title="See, touch & experience quality before buying." intro="Walk through real materials, compare finishes and colours, and get expert advice from our team at A.B. Road, Rau." image={hero.url} />
      <DisplayYard />
      <FinalCta />
    </>
  );
}
